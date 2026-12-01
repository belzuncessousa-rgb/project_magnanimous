/// <reference types="node" />
// Nominees (author, 2 December 2026): whenever a party asks Lara for a post, she can ask who it has in mind, and her
// answer is about the person as well as the post. The people are placeholder slots (content/characters.json,
// `nominee_<party>_<post>`): the tests assert on slot ids and flags, never on names. For each ask: the question is
// offered, plays the lines, and each answer writes its flag; the epilogue names an accepted and a refused chair.
import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { Game } from '../../src/game/game';
import { resolveVote } from '../../src/game/politics';
import { countElection } from '../../src/game/term';

type Flags = Record<string, string | number | boolean>;

function turnIndexAt(chapter: number, turn: number): number {
  let index = 1;
  for (const c of content.chapters) for (const t of c.turns) { if (c.id < chapter || (c.id === chapter && t.turn < turn)) index++; }
  return index;
}

/** A fixture: the calendar jumps to chapter.turn with the given flags, as if the earlier chapters had written them. */
export function fixture(chapter: number, turn: number, flags: Flags = {}, more?: (game: Game) => void): Game {
  const game = Game.newGame(content);
  const s = game.state;
  Object.assign(s.flags, { tutorial_done: true, first_budget_signed: true, second_budget_signed: true, budget_outcome: 'flat', budget_ceiling: 0 }, flags);
  for (const m of content.ministries) s.flags['budget.' + m.id] ??= m.tiers.low ? 'low' : 'cut';
  s.chapter = chapter; s.turn = turn; s.turnIndex = turnIndexAt(chapter, turn);
  s.resources.FC = 200;
  more?.(game);
  game.startTurn();
  return game;
}

/** Play one scene with preferences (taken in order as they are offered); returns the labels chosen, every label that
 *  was offered, and every line heard with its speaker. */
export function play(game: Game, id: string, prefs: RegExp[] = []) {
  const runner = game.startScene(id);
  const chosen: string[] = [], offered = new Set<string>(), heard: string[] = [];
  const left = [...prefs];
  for (let step = 0; step < 3000; step++) {
    const item = runner.next();
    if (item.type === 'prose') heard.push(`${item.prose.speaker ? item.prose.speaker + ': ' : ''}${item.prose.text}`);
    if (item.type === 'end') { expect(runner.warnings, id).toEqual([]); game.completeScene(id, item.nextScene); return { chosen, offered: [...offered].join('\n'), heard: heard.join('\n') }; }
    if (item.type === 'ui' && item.arg === 'election-count') countElection(game.state);
    if (item.type === 'ui' && item.action === 'vote') { const bill = content.bills.find(b => b.id === item.arg); if (bill) resolveVote(game.state, bill, {}); }
    if (item.type === 'choices') {
      const options = item.options.filter(o => o.affordable && !o.locked);
      for (const o of options) offered.add(o.choice.label);
      let pick = undefined as (typeof options)[number] | undefined;
      for (let i = 0; i < left.length && !pick; i++) { pick = options.find(o => left[i]!.test(o.choice.label)); if (pick) left.splice(i, 1); }
      pick ??= options.find(o => /finish|enough|leave|return|continue|keep|ready|close/i.test(o.choice.label)) ?? options[0]!;
      chosen.push(pick.choice.label);
      runner.choose(pick.index);
    }
  }
  throw new Error(`${id} did not finish`);
}

export const loyal = (id: string, value: number) => (g: Game) => { const a = g.state.actors[id]!; a.base.loyalty += value - a.loyalty; a.loyalty = value; };

interface Ask {
  /** the slot in content/characters.json */
  slot: string;
  scene: string;
  at: [number, number];
  flags?: Flags;
  more?: (game: Game) => void;
  /** picks that reach the beat where the post is asked for */
  reach?: RegExp[];
  question: RegExp;
  /** a line that is heard only after the question */
  lines: RegExp;
  /** the flag written for the person: nominee.<key> */
  key: string;
  /** picks after the question, and the value each writes */
  answers: { picks: RegExp[]; value: 'accepted' | 'other_name' | 'refused'; also?: Flags }[];
  /** an answer that exists only after asking */
  onlyAfterAsking: RegExp;
  /** the plain answer that gives the post, taken without asking */
  plain: RegExp[];
}

const acted: Flags = { 'control.project1': 'state', labor_compact: true, cv_price: 'signed' };
const cv = [/communist vanguard invitation/i, /file the communist vanguard/i];

const ASKS: Ask[] = [
  { slot: 'nominee_opp_port', scene: 'term-port', at: [2, 1], flags: { opp_price_1: 1 }, question: /who is odel's candidate/i, lines: /Odel vouches for the candidate/, key: 'opp_port',
    answers: [
      { picks: [/appoint the qualified opp nominee/i], value: 'accepted', also: { port_appointed: 'opp' } },
      { picks: [/ask odel for a second name/i], value: 'other_name', also: { port_appointed: 'opp' } },
      { picks: [/use the independent shortlist/i], value: 'refused', also: { port_appointed: 'merit' } },
    ], onlyAfterAsking: /ask odel for a second name/i, plain: [/appoint the qualified opp nominee/i] },
  { slot: 'nominee_opp_works', scene: 'party-coalition-calendar', at: [6, 2], flags: { 'bench_debt.any': true, 'bench_debt.opp': 'ministry', 'bench_debt_bill.opp': 'term_budget' },
    question: /who is your man for the secretariat/i, lines: /my party vouches for it/, key: 'opp_works',
    answers: [
      { picks: [/pay it\. all of it, on the page/i], value: 'accepted', also: { bench_debts: 'honoured', opp_ministry_honoured: true } },
      { picks: [/under another name/i], value: 'other_name', also: { bench_debts: 'honoured', opp_ministry_honoured: true } },
      { picks: [/the votes were cast/i], value: 'refused', also: { bench_debts: 'broken' } },
    ], onlyAfterAsking: /under another name/i, plain: [/pay it\. all of it, on the page/i] },
  { slot: 'nominee_opp_health', scene: 'party-coalition-calendar', at: [6, 2], question: /who is the opp's doctor/i, lines: /party vouches for its doctor/, key: 'opp_health',
    answers: [
      { picks: [/send me the opp's doctor/i], value: 'accepted', also: { cabinet_departure: 'coalition', dara_resigned: true } },
      { picks: [/send me a second name/i], value: 'other_name', also: { cabinet_departure: 'coalition', dara_resigned: true } },
      { picks: [/your deputy takes the ministry/i], value: 'refused', also: { cabinet_departure: 'released' } },
    ], onlyAfterAsking: /send me a second name/i, plain: [/send me the opp's doctor/i] },
  { slot: 'nominee_cv_justice', scene: 'term-nomination', at: [8, 1], flags: acted, more: loyal('cv', 1), reach: cv, question: /who would sit in justice/i, lines: /one name for that ministry, and it vouches/, key: 'cv_justice',
    answers: [
      { picks: [/both chairs/i], value: 'accepted', also: { cv_terms: 'ministries' } },
      { picks: [/not that name for justice/i, /defense stays where it is/i], value: 'other_name', also: { cv_terms: 'labour' } },
    ], onlyAfterAsking: /not that name for justice/i, plain: [/defense stays where it is/i] },
  { slot: 'nominee_cp_planning', scene: 'term-nomination', at: [8, 1], flags: { cp_nomination_platform: true }, reach: [/capital party invitation/i, /file the capital party/i],
    question: /who would your party bring/i, lines: /My bench has a name for Planning and Development/, key: 'cp_planning',
    answers: [
      { picks: [/planning goes to your bench's name/i], value: 'accepted' },
      { picks: [/send me another name/i], value: 'other_name' },
      { picks: [/no chair is promised/i], value: 'refused' },
    ], onlyAfterAsking: /planning goes to your bench's name/i, plain: [] },
  { slot: 'nominee_ca_audit', scene: 'term-record-review', at: [7, 1], reach: [/call roan telves/i], question: /who would you put at the head of it/i, lines: /The Alliance has a name it would vouch for/, key: 'ca_audit',
    answers: [
      { picks: [/the audit office is yours to design/i], value: 'accepted', also: { 'coalition_offer.ca': 'accepted' } },
      { picks: [/filled by open competition/i], value: 'other_name', also: { 'coalition_offer.ca': 'accepted' } },
      { picks: [/i wanted you to hear the list from me/i], value: 'refused', also: { 'coalition_offer.ca': 'declined' } },
    ], onlyAfterAsking: /filled by open competition/i, plain: [/the audit office is yours to design/i] },
  { slot: 'nominee_nf_commission', scene: 'party-nf-terms', at: [6, 3], flags: { nf_channel: 'open' }, question: /who would chair that commission/i, lines: /My party chose it and vouches for it/, key: 'nf_commission',
    answers: [
      { picks: [/the syllabus\. your commission/i], value: 'accepted', also: { nf_pact: 'curriculum' } },
      { picks: [/under another chair/i], value: 'other_name', also: { nf_pact: 'curriculum' } },
      { picks: [/no clause/i], value: 'refused', also: { nf_channel: 'declined' } },
    ], onlyAfterAsking: /under another chair/i, plain: [/the syllabus\. your commission/i] },
  { slot: 'nominee_fff_centres', scene: 'party-fff-endorsement', at: [8, 2], flags: { campaign_active: true, candidate: 'pm', 'coalition_offer.fff': 'accepted' },
    question: /who would hold the register/i, lines: /It has a name, and it vouches for the name/, key: 'fff_centres',
    answers: [
      { picks: [/accept the endorsement/i, /issue the statement/i], value: 'accepted', also: { fff_endorsement_announced: true } },
      { picks: [/accept the endorsement/i, /appointed by the ministry/i], value: 'other_name', also: { fff_endorsement_announced: true } },
      { picks: [/continue without their endorsement/i], value: 'refused', also: { fff_endorses: 'solano' } },
    ], onlyAfterAsking: /appointed by the ministry/i, plain: [/accept the endorsement/i, /issue the statement/i] },
];

describe('nominees: every ask has a slot, a question and an answer about the person', () => {
  it('every slot is a placeholder entry in the cast', () => {
    const raw = content.world.actors;
    for (const slot of [...ASKS.map(a => a.slot), 'nominee_cv_defense', 'nominee_cv_intelligence']) expect(raw.some(a => a.id === slot), slot).toBe(true);
  });

  for (const ask of ASKS) {
    it(`${ask.slot}: ${ask.scene}`, () => {
      const start = () => fixture(ask.at[0], ask.at[1], ask.flags, ask.more);
      for (const answer of ask.answers) {
        const game = start();
        const { heard, chosen } = play(game, ask.scene, [...(ask.reach ?? []), ask.question, ...answer.picks]);
        expect(chosen.some(label => ask.question.test(label)), 'the question is offered').toBe(true);
        expect(heard).toMatch(ask.lines);
        expect(heard).toMatch(/reservation/);
        expect(game.state.flags['asked.' + ask.slot]).toBe(true);
        expect(game.state.flags['nominee.' + ask.key], answer.value).toBe(answer.value);
        if (answer.also) expect(game.state.flags).toMatchObject(answer.also);
      }
      // without asking: the lines are not heard, the answer about the person is not offered, and the plain answer
      // that gives the post still writes the name as accepted
      const plain = start();
      const quiet = play(plain, ask.scene, [...(ask.reach ?? []), ...ask.plain]);
      expect(quiet.heard).not.toMatch(ask.lines);
      expect(quiet.offered).not.toMatch(ask.onlyAfterAsking);
      expect(plain.state.flags['asked.' + ask.slot]).toBeUndefined();
      expect(plain.state.flags['nominee.' + ask.key]).toBe(ask.plain.length ? 'accepted' : undefined);
    });
  }

  it('a refusal without the question leaves the person unset', () => {
    const port = fixture(2, 1, { opp_price_1: 1 });
    play(port, 'term-port', [/use the independent shortlist/i]);
    expect(port.state.flags['nominee.opp_port']).toBeUndefined();
    const front = fixture(6, 3, { nf_channel: 'open' });
    play(front, 'party-nf-terms', [/no clause/i]);
    expect(front.state.flags['nominee.nf_commission']).toBeUndefined();
  });

  it('the OPP\'s doctor takes Health now: later scenes speak under the slot\'s label', () => {
    const game = fixture(6, 2);
    play(game, 'party-coalition-calendar', [/send me the opp's doctor/i]);
    const label = content.world.actors.find(a => a.id === 'nominee_opp_health')!.name;
    const later = play(game, 'term-late-services');
    expect(later.heard).toMatch(new RegExp('^' + label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ': ', 'm'));
    expect(later.heard).not.toMatch(/^Owin Dara: |^Acting Health Minister: /m);
    // a second name, or the deputy, is an acting minister as before
    const second = fixture(6, 2);
    play(second, 'party-coalition-calendar', [/who is the opp's doctor/i, /send me a second name/i]);
    expect(play(second, 'term-late-services').heard).toMatch(/^Acting Health Minister: /m);
  });
});

describe('nominees: the Vanguard\'s price follows the record', () => {
  it('a president who governed as its ally is asked for two chairs, names the security chair, and may ask about both names', () => {
    const game = fixture(8, 1, acted, loyal('cv', 1));
    expect(game.state.flags['record.vanguard']).toBe(true);
    const { heard, offered } = play(game, 'term-nomination', [...cv, /both chairs/i, /who would hold each of them/i, /not that name for intelligence/i, /^"Defense\."$/]);
    expect(heard).toMatch(/two chairs in the next cabinet/);
    expect(heard).toMatch(/For Defense my conference has one name, and for Intelligence another/);
    expect(offered).not.toMatch(/all three chairs|two of the three/i);
    expect(game.state.flags).toMatchObject({ candidate: 'cv', cv_terms: 'ministries', cv_security: 'defense',
      'asked.nominee_cv_defense': true, 'asked.nominee_cv_intelligence': true,
      'nominee.cv_justice': 'accepted', 'nominee.cv_defense': 'accepted', 'nominee.cv_intelligence': 'refused' });

    // another name for the chair she gives
    const other = fixture(8, 1, acted, loyal('cv', 1));
    play(other, 'term-nomination', [...cv, /both chairs/i, /who would hold each of them/i, /not that name for intelligence/i, /^"Intelligence\."$/]);
    expect(other.state.flags).toMatchObject({ cv_security: 'intelligence', 'nominee.cv_intelligence': 'other_name', 'nominee.cv_defense': 'refused' });

    // she may close the second chair after asking: one chair, both names refused
    const closed = fixture(8, 1, acted, loyal('cv', 1));
    const before = closed.state.actors.cv!.loyalty;
    play(closed, 'term-nomination', [...cv, /both chairs/i, /who would hold each of them/i, /neither, with those names/i]);
    expect(closed.state.flags).toMatchObject({ cv_terms: 'labour', 'nominee.cv_defense': 'refused', 'nominee.cv_intelligence': 'refused' });
    expect(closed.state.flags.cv_security).toBeUndefined();
    expect(closed.state.actors.cv!.loyalty).toBe(before);

    // one chair only stays an answer on this path
    const one = fixture(8, 1, acted, loyal('cv', 1));
    play(one, 'term-nomination', [...cv, /defense stays where it is/i]);
    expect(one.state.flags).toMatchObject({ cv_terms: 'labour', 'nominee.cv_justice': 'accepted' });
    expect(one.state.flags['nominee.cv_defense']).toBeUndefined();
  });

  it('a president who did not is asked for all three, and cannot give one', () => {
    const start = () => fixture(8, 1, { labor_compact: true }, loyal('cv', 4.5));
    const game = start();
    expect(game.state.flags['record.vanguard']).toBeUndefined();
    const before = game.state.actors.cv!.loyalty;
    const { heard, offered } = play(game, 'term-nomination', [...cv, /and the names for defense and intelligence/i, /not that name for defense/i, /all three chairs/i]);
    expect(heard).toMatch(/three chairs in the next cabinet/);
    expect(heard).toMatch(/my conference will not sign for one/);
    expect(heard).toMatch(/For Defense my conference has one name, and for Intelligence another/);
    expect(offered).not.toMatch(/both chairs|defense stays where it is/i);
    expect(game.state.flags).toMatchObject({ candidate: 'cv', cv_terms: 'all', cv_security: 'both',
      'nominee.cv_justice': 'accepted', 'nominee.cv_defense': 'other_name', 'nominee.cv_intelligence': 'accepted' });
    // all three is worth a point, the other name costs one
    expect(game.state.actors.cv!.loyalty).toBe(before);

    // two of the three costs the Vanguard's opinion, and she names the security chair
    const two = start();
    const twoBefore = two.state.actors.cv!.loyalty;
    const second = play(two, 'term-nomination', [...cv, /two of the three/i, /^"Intelligence\."$/]);
    expect(two.state.flags).toMatchObject({ cv_terms: 'ministries', cv_security: 'intelligence', 'nominee.cv_justice': 'accepted', 'nominee.cv_intelligence': 'accepted' });
    expect(two.state.actors.cv!.loyalty).toBe(twoBefore - 1);
    expect(second.offered).not.toMatch(/neither, with those names/i);

    // the default answer of a route with no plan is the full price
    const plain = start();
    play(plain, 'term-nomination', cv);
    expect(plain.state.flags).toMatchObject({ cv_terms: 'all', cv_security: 'both' });
  });
});

describe('nominees: the epilogue reads the answers', () => {
  const won: Flags = { term_ending: 'reelected', election_winner: 'lara' };

  it('names an accepted and a refused chair for a re-elected president, and nothing on a defeat', () => {
    const flags: Flags = { ...acted, candidate: 'cv', cv_terms: 'ministries', cv_security: 'defense',
      'nominee.cv_justice': 'accepted', 'nominee.cv_defense': 'accepted', 'nominee.cv_intelligence': 'refused', 'nominee.nf_commission': 'other_name', 'nominee.opp_works': 'refused' };
    const heard = play(fixture(8, 3, { ...flags, ...won }), 'term-epilogue').heard;
    expect(heard).toMatch(/The first paper in the diary is the cabinet list/);
    expect(heard).toMatch(/The Vanguard's name is on it, for Justice, Interior and Labour/);
    expect(heard).toMatch(/The Vanguard's name is on it, for Defense/);
    expect(heard).toMatch(/Intelligence is not on the Vanguard's page/);
    expect(heard).toMatch(/Renata Salgado cleared her own desk/);
    expect(heard).toMatch(/in place of the Front's first name/);
    expect(heard).toMatch(/The secretariat Odel's man was promised is on no page/);
    expect(heard).not.toMatch(/Darian Kesht has returned his pass/);

    const lost = play(fixture(8, 3, { ...flags, term_ending: 'defeated', election_winner: 'solano' }), 'term-epilogue').heard;
    expect(lost).not.toMatch(/cabinet list|The Vanguard's name is on it|on no page/);

    // nobody engaged: no list at all
    const quiet = play(fixture(8, 3, { candidate: 'pm', ...won }), 'term-epilogue').heard;
    expect(quiet).not.toMatch(/cabinet list/);
  });

  it('all three chairs have their line in the Vanguard\'s ending', () => {
    const heard = play(fixture(8, 3, { ...acted, candidate: 'cv', cv_terms: 'all', cv_security: 'both', ...won,
      'nominee.cv_justice': 'accepted', 'nominee.cv_defense': 'accepted', 'nominee.cv_intelligence': 'accepted' }), 'term-epilogue').heard;
    expect(heard).toMatch(/three names, for Justice, for Defense and for Intelligence/);
    expect(heard).toMatch(/Darian Kesht has returned his pass/);
  });
});
