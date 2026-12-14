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
import { coalitionSupport } from '../../src/game/election';
import { termAchievements } from '../../src/game/achievements';
import { closeCabinetList, COVETED, MINISTRIES, wantsPair } from '../../src/game/cabinet';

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
  reservation?: RegExp;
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
  { slot: 'nominee_opp_port', scene: 'term-port', at: [2, 1], flags: { opp_price_1: 1 }, question: /who is odel's candidate/i, lines: /Álvaro Neri.*Harbour engineer/, reservation: /He'd be signing their appointments/, key: 'opp_port',
    answers: [
      { picks: [/appoint the qualified opp nominee/i], value: 'accepted', also: { port_appointed: 'opp' } },
      { picks: [/ask odel for a second name/i], value: 'other_name', also: { port_appointed: 'opp' } },
      { picks: [/use the independent shortlist/i], value: 'refused', also: { port_appointed: 'merit' } },
    ], onlyAfterAsking: /ask odel for a second name/i, plain: [/appoint the qualified opp nominee/i] },
  { slot: 'nominee_opp_works', scene: 'party-coalition-calendar', at: [6, 2], flags: { 'bench_debt.any': true, 'bench_debt.opp': 'ministry', 'bench_debt_bill.opp': 'term_budget' },
    question: /who is your man for the secretariat/i, lines: /Rui Saldan, Melissa Matel's works secretary/, reservation: /three councils.*waiting longer/i, key: 'opp_works',
    answers: [
      { picks: [/pay it\. all of it, on the page/i], value: 'accepted', also: { bench_debts: 'honoured', opp_ministry_honoured: true } },
      { picks: [/under another name/i], value: 'other_name', also: { bench_debts: 'honoured', opp_ministry_honoured: true } },
      { picks: [/the votes were cast/i], value: 'refused', also: { bench_debts: 'broken' } },
    ], onlyAfterAsking: /under another name/i, plain: [/pay it\. all of it, on the page/i] },
  { slot: 'nominee_opp_health', scene: 'party-coalition-calendar', at: [6, 2], question: /who is the opp's doctor/i, lines: /Dr. Ivo Valim.*night clinic/, reservation: /appointments secretary/i, key: 'opp_health',
    answers: [
      { picks: [/send me the opp's doctor/i], value: 'accepted', also: { cabinet_departure: 'coalition', dara_resigned: true } },
      { picks: [/send me a second name/i], value: 'other_name', also: { cabinet_departure: 'coalition', dara_resigned: true } },
      { picks: [/your deputy takes the ministry/i], value: 'refused', also: { cabinet_departure: 'released' } },
    ], onlyAfterAsking: /send me a second name/i, plain: [/send me the opp's doctor/i] },
  { slot: 'nominee_cv_justice', scene: 'term-nomination', at: [8, 1], flags: acted, more: loyal('cv', 1), reach: cv, question: /who would sit in justice/i, lines: /Eva Amaro.*Friday sitting/, reservation: /clients ought to hear that from her/, key: 'cv_justice',
    answers: [
      { picks: [/both chairs/i], value: 'accepted', also: { cv_terms: 'ministries' } },
      { picks: [/not that name for justice/i, /defense stays where it is/i], value: 'other_name', also: { cv_terms: 'labour' } },
    ], onlyAfterAsking: /not that name for justice/i, plain: [/defense stays where it is/i] },
  { slot: 'nominee_cp_planning', scene: 'term-nomination', at: [8, 1], flags: { cp_nomination_platform: true }, reach: [/capital party invitation/i, /file the capital party/i],
    question: /who would your party bring/i, lines: /Lia Veras for Planning/, reservation: /owns a share in the exchange/i, key: 'cp_planning',
    answers: [
      { picks: [/planning goes to your bench's name/i], value: 'accepted' },
      { picks: [/send me another name/i], value: 'other_name' },
      { picks: [/no chair is promised/i], value: 'refused' },
    ], onlyAfterAsking: /planning goes to your bench's name/i, plain: [] },
  { slot: 'nominee_ca_audit', scene: 'term-record-review', at: [7, 1], reach: [/call roan telves/i], question: /who would you put at the head of it/i, lines: /Leonor Paes, the Justice registrar/, reservation: /we sign the district payments/i, key: 'ca_audit',
    answers: [
      { picks: [/the audit office is yours to design/i], value: 'accepted', also: { 'coalition_offer.ca': 'accepted' } },
      { picks: [/filled by open competition/i], value: 'other_name', also: { 'coalition_offer.ca': 'accepted' } },
      { picks: [/i wanted you to hear the list from me/i], value: 'refused', also: { 'coalition_offer.ca': 'declined' } },
    ], onlyAfterAsking: /filled by open competition/i, plain: [/the audit office is yours to design/i] },
  { slot: 'nominee_nf_commission', scene: 'party-nf-terms', at: [6, 3], flags: { nf_channel: 'open' }, question: /who would chair that commission/i, lines: /Tomás Veiga.*school history/, reservation: /year before the disappearances/i, key: 'nf_commission',
    answers: [
      { picks: [/the syllabus\. your commission/i], value: 'accepted', also: { nf_pact: 'curriculum' } },
      { picks: [/under another chair/i], value: 'other_name', also: { nf_pact: 'curriculum' } },
      { picks: [/no clause/i], value: 'refused', also: { nf_channel: 'declined' } },
    ], onlyAfterAsking: /under another chair/i, plain: [/the syllabus\. your commission/i] },
  { slot: 'nominee_fff_centres', scene: 'party-fff-endorsement', at: [8, 2], flags: { campaign_active: true, candidate: 'pm', 'coalition_offer.fff': 'accepted' },
    question: /who would hold the register|why does the conference want Joana/i, lines: /Joana Reis.*lunch register/, reservation: /Who signs off on that one/, key: 'fff_centres',
    answers: [
      { picks: [/accept the endorsement/i, /issue the statement/i], value: 'accepted', also: { fff_endorsement_announced: true } },
      { picks: [/accept the endorsement/i, /appointed by the ministry/i], value: 'other_name', also: { fff_endorsement_announced: true } },
      { picks: [/continue without their endorsement/i], value: 'refused', also: { fff_endorses: 'solano' } },
    ], onlyAfterAsking: /appointed by the ministry/i, plain: [/accept the endorsement/i, /issue the statement/i] },
];

describe('nominees: every ask has a slot, a question and an answer about the person', () => {
  it('every nominee has an entry in the cast', () => {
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
        expect(heard).toMatch(ask.reservation ?? /reservation/);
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

  it('asking first never changes what the plain answers cost', () => {
    // an [if:] token conditions every later effect of a choice: the person's flag must not swallow the existing effects
    const pairs: [string, [number, number], Flags, RegExp, RegExp[], string[]][] = [
      ['party-nf-terms', [6, 3], { nf_channel: 'open' }, /who would chair that commission/i, [/no clause/i], ['nf']],
      ['party-coalition-calendar', [6, 2], { 'bench_debt.any': true, 'bench_debt.opp': 'ministry', 'bench_debt.cp': 'deal' }, /who is your man for the secretariat/i, [/the votes were cast/i], ['mertens', 'opp', 'cp']],
      ['party-coalition-calendar', [6, 2], {}, /who is the opp's doctor/i, [/your deputy takes the ministry/i], ['dara']],
      ['term-port', [2, 1], { opp_price_1: 1 }, /who is odel's candidate/i, [/use the independent shortlist/i], ['opp']],
    ];
    for (const [scene, at, flags, question, picks, actors] of pairs) {
      const untouched = fixture(at[0], at[1], flags), plain = fixture(at[0], at[1], flags), asked = fixture(at[0], at[1], flags);
      play(plain, scene, picks);
      play(asked, scene, [question, ...picks]);
      for (const id of actors) expect(asked.state.actors[id]!.loyalty, scene + ' ' + id).toBe(plain.state.actors[id]!.loyalty);
      expect(asked.state.regions.mognagna!.approval).toBe(plain.state.regions.mognagna!.approval);
      // and the plain answer did move something, except at the port, where the board's shortlist is free
      if (scene !== 'term-port') expect(actors.some(id => plain.state.actors[id]!.loyalty !== untouched.state.actors[id]!.loyalty), scene).toBe(true);
    }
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
  it('a prior Defense inquiry still allows Lara to hear the Intelligence name at the filing', () => {
    const game = fixture(8, 1, { ...acted, 'asked.nominee_cv_defense': true }, loyal('cv', 1));
    const filing = play(game, 'term-nomination', [...cv, /both chairs/i, /who would hold each of them/i, /^"Intelligence\."$/]);
    expect(filing.heard).toMatch(/Ada Urbel for Intelligence/);
    expect(filing.heard.match(/Two chairs\. You may tell me now/g)).toHaveLength(1);
    expect(game.state.flags.cv_security).toBe('intelligence');
  });

  it('a president who governed as its ally is asked for two chairs, names the security chair, and may ask about both names', () => {
    const game = fixture(8, 1, acted, loyal('cv', 1));
    expect(game.state.flags['record.vanguard']).toBe(true);
    const { heard, offered } = play(game, 'term-nomination', [...cv, /both chairs/i, /who would hold each of them/i, /not that name for intelligence/i, /^"Defense\."$/]);
    expect(heard).toMatch(/two chairs in the next cabinet/);
    expect(heard).toMatch(/Bruno Sera for Defense[\s\S]*Ada Urbel for Intelligence/);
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
    expect(heard).toMatch(/Bruno Sera for Defense[\s\S]*Ada Urbel for Intelligence/);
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

  it('the history commission cannot report after Lara separately withdraws the syllabus', () => {
    for (const chair of ['accepted', 'other_name']) {
      const flags = { ...won, 'nominee.nf_commission': chair, curriculum_answer: 'voluntary' };
      const signed = play(fixture(8, 3, { ...flags, syllabus_answer: 'kept' }), 'term-epilogue').heard;
      const withdrawn = play(fixture(8, 3, { ...flags, syllabus_answer: 'withdrawn' }), 'term-epilogue').heard;
      expect(signed).toMatch(/history commission's first report/);
      expect(withdrawn).not.toMatch(/history commission's first report/);
    }
  });

  it('names an accepted and a refused chair for a re-elected president, and nothing on a defeat', () => {
    const flags: Flags = { ...acted, candidate: 'cv', cv_terms: 'ministries', cv_security: 'defense',
      'nominee.cv_justice': 'accepted', 'nominee.cv_defense': 'accepted', 'nominee.cv_intelligence': 'refused', 'nominee.nf_commission': 'other_name', 'nominee.opp_works': 'refused',
      'cabinet.justice': 'cv', 'cabinet.defense': 'cv', cabinet_closed: true };
    const heard = play(fixture(8, 3, { ...flags, ...won }), 'term-epilogue').heard;
    expect(heard).toMatch(/The first paper in the diary is the cabinet list/);
    expect(heard).toMatch(/Eva Amaro takes Justice, Interior and Labour/);
    expect(heard).toMatch(/Bruno Sera takes Defense/);
    expect(heard).toMatch(/Intelligence is not on the Vanguard's page/);
    expect(heard).toMatch(/Renata Salgado heard it from you/);
    expect(heard).toMatch(/in place of the Front's first name/);
    expect(heard).toMatch(/Odel's candidate never took up the post/);
    expect(heard).not.toMatch(/Darian Kesht returned his pass/);

    const lost = play(fixture(8, 3, { ...flags, term_ending: 'defeated', election_winner: 'solano' }), 'term-epilogue').heard;
    expect(lost).not.toMatch(/cabinet list|Eva Amaro takes Justice|on no page/);

    // nobody engaged: no list at all
    const quiet = play(fixture(8, 3, { candidate: 'pm', ...won }), 'term-epilogue').heard;
    expect(quiet).not.toMatch(/cabinet list/);
  });

  it('all three chairs have their line in the Vanguard\'s ending', () => {
    const heard = play(fixture(8, 3, { ...acted, candidate: 'cv', cv_terms: 'all', cv_security: 'both', ...won,
      'nominee.cv_justice': 'accepted', 'nominee.cv_defense': 'accepted', 'nominee.cv_intelligence': 'accepted', 'cabinet.intelligence': 'cv' }), 'term-epilogue').heard;
    expect(heard).toMatch(/three names, for Justice, for Defense and for Intelligence/);
    expect(heard).toMatch(/Darian Kesht returned his pass/);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// The cabinet for the run (author, 2 December 2026): competent, unaffiliated people met during the term, the list at
// 8.1, the Communications seat, and two late faces at the last address. All of them are placeholder slots.

const label = (slot: string) => content.world.actors.find(a => a.id === slot)!.name;
const spoke = (heard: string, slot: string) => heard.split('\n').some(line => line.startsWith(label(slot) + ': '));
const pm = [/seek the popular movement/i, /file the popular movement/i];

describe('the cabinet for the run: people met during the term', () => {
  const MEETINGS: { slot: string; scene: string; at: [number, number]; flags?: Flags; picks?: RegExp[] }[] = [
    { slot: 'independent_intelligence', scene: 'p2-intelligence-briefing', at: [2, 1] },
    { slot: 'independent_health', scene: 'institution-health-hours', at: [3, 2] },
    { slot: 'celebrity_communications', scene: 'p2-festival', at: [3, 3], picks: [/i'll go/i] },
    { slot: 'independent_defense', scene: 'institution-defense-report', at: [4, 1] },
    { slot: 'independent_education', scene: 'institution-school-term', at: [5, 2], flags: { 'budget.education': 'regular', 'initiative.basic_education': true } },
    { slot: 'independent_planning', scene: 'term-project-site-second', at: [6, 1], flags: { great_project2: 2 } },
    { slot: 'independent_justice', scene: 'term-case-lists', at: [7, 2] },
  ];

  it('each is met in the scene where they were placed, across the term', () => {
    for (const m of MEETINGS) {
      const game = fixture(m.at[0], m.at[1], m.flags);
      expect(game.state.flags['met.' + m.slot], m.slot).toBeUndefined();
      const { heard } = play(game, m.scene, m.picks);
      expect(game.state.flags['met.' + m.slot], m.slot).toBe(true);
      expect(spoke(heard, m.slot), m.slot + ' speaks under the slot label').toBe(true);
    }
    expect(new Set(MEETINGS.map(m => m.at[0])).size).toBeGreaterThanOrEqual(6);
    // a president who stayed away never met the person
    const away = fixture(3, 3);
    play(away, 'p2-festival', [/send a message/i]);
    expect(away.state.flags['met.celebrity_communications']).toBeUndefined();
    const cut = fixture(5, 2, { 'budget.education': 'cut' });
    play(cut, 'institution-school-term');
    expect(cut.state.flags['met.independent_education']).toBeUndefined();
  });

  it('the list offers a chair only for a person she met, and its default exit changes nothing', () => {
    const none = fixture(8, 1, {}, loyal('pm', 2));
    const skipped = play(none, 'term-nomination', pm);
    expect(none.state.flags.candidate).toBe('pm');
    expect(skipped.offered).toMatch(/Health and Social Programmes/);
    expect(skipped.offered).not.toMatch(/get Nara|Marta Leal|Porper to stand/i);

    const met = fixture(8, 1, { 'met.independent_defense': true, 'met.independent_health': true }, loyal('pm', 2));
    const cabinetFlags = (game: Game) => Object.keys(game.state.flags).filter(k => k.startsWith('cabinet'));
    const plain = play(met, 'term-nomination', pm);
    expect(plain.offered).toMatch(/^Defense$/m);
    expect(plain.offered).toMatch(/^Health and Social Programmes$/m);
    // Planning is listed because the Movement's bench would take it as its second choice
    expect(plain.offered).toMatch(/^Planning and Development$/m);
    expect(plain.offered).not.toMatch(/^Education$|^Intelligence$|^Justice, Interior and Labour$|^Communications$/m);
    expect(plain.chosen.at(-1)).toMatch(/leave the list as it stands/i);
    // closed as promised: her own party has its first choice, and the chairs she did not settle stay with their ministers
    expect(cabinetFlags(met).sort()).toEqual(['cabinet.health', 'cabinet_closed', 'cabinet_deal.pm']);
    expect(met.state.flags).toMatchObject({ 'cabinet.health': 'pm', 'cabinet_deal.pm': 'first' });

    // naming the person where nobody was promised the chair costs nothing
    const named = fixture(8, 1, { 'met.independent_defense': true }, loyal('pm', 2));
    const opinions = () => ['pm', 'opp', 'cp', 'cv', 'nf', 'ca', 'fff'].map(id => named.state.actors[id]!.loyalty);
    const before = opinions();
    const { heard } = play(named, 'term-nomination', [...pm, /^Defense$/, /name the person i met for defense/i]);
    expect(heard).toMatch(/Davi Rios, the quartermaster/);
    expect(named.state.flags).toMatchObject({ 'cabinet.defense': 'independent', 'cabinet.defense.name': 'independent_defense', cabinet_listed: true });
    expect(opinions()).toEqual(before);
    expect(cabinetFlags(named).filter(k => k.startsWith('cabinet_broken'))).toEqual([]);
    // or the chair stays with its minister
    const kept = fixture(8, 1, { 'met.independent_defense': true }, loyal('pm', 2));
    play(kept, 'term-nomination', [...pm, /^Defense$/, /aldric voss keeps defense/i]);
    expect(kept.state.flags['cabinet.defense']).toBe('sitting');
  });

  it('the coveted table: every ministry but Health has at least two claimants, and Education three first choices', () => {
    const claimants = (chair: string) => Object.entries(COVETED).filter(([, want]) => want.first === chair || want.fallback === chair).map(([party]) => party);
    for (const chair of MINISTRIES) expect(claimants(chair).length, chair).toBeGreaterThanOrEqual(chair === 'health' || chair === 'intelligence' ? 1 : 2);
    // the Vanguard's own ticket adds Intelligence to its page (term-nomination), so that chair has two claimants as well
    expect(claimants('intelligence')).toEqual(['opp']);
    expect(Object.entries(COVETED).filter(([, want]) => want.first === 'education').map(([party]) => party).sort()).toEqual(['ca', 'fff', 'nf']);
    expect(claimants('defense').sort()).toEqual(['cv', 'nf']);
    expect(claimants('justice').sort()).toEqual(['ca', 'cp', 'cv', 'fff', 'opp']);
  });

  /** Move a game that has already been played to a later turn of the calendar, keeping its flags. */
  const move = (game: Game, chapter: number, turn: number) => { const s = game.state; s.chapter = chapter; s.turn = turn; s.turnIndex = turnIndexAt(chapter, turn); game.startTurn(); };
  const deals = (game: Game) => Object.fromEntries(Object.entries(game.state.flags).filter(([k]) => k.startsWith('cabinet_deal.')).map(([k, v]) => [k.slice('cabinet_deal.'.length), v]));
  const chairs = (game: Game) => Object.fromEntries(MINISTRIES.map(chair => [chair, game.state.flags['cabinet.' + chair]]).filter(([, v]) => v !== undefined));

  /** An ordinary route to three allies: Daur's page at 6.3, then Muul's and Telves's calls at 7.1, played in the scenes. */
  function threeAllies(): Game {
    const game = fixture(6, 3, { nf_channel: 'open' }, loyal('pm', 2));
    const pact = play(game, 'party-nf-terms', [/the port, and the survey/i]);
    expect(pact.heard).toMatch(/my party asks Education, and if Education is spoken for, Defense/);
    move(game, 7, 1);
    const review = play(game, 'term-record-review', [/call pastor kerner muul/i, /bring the text/i, /call roan telves/i, /the audit office is yours to design/i]);
    expect(review.heard).toMatch(/Education first\. Failing that, Justice with the Interior/);
    expect(review.heard).toMatch(/Education, or failing that Justice, Interior and Labour/);
    expect(game.state.flags).toMatchObject({ nf_pact: 'tekoku', 'ask.nf': 'education', 'ask.nf.fallback': 'defense', 'ask.fff': 'education', 'ask.fff.fallback': 'justice',
      'ask.ca': 'education', 'ask.ca.fallback': 'justice', 'coalition_offer.fff': 'accepted', 'coalition_offer.ca': 'accepted' });
    move(game, 8, 1);
    return game;
  }

  it('one ally is no collision: everyone has a first choice and nothing moves', () => {
    const game = fixture(7, 1, {}, loyal('pm', 2));
    play(game, 'term-record-review', [/call roan telves/i, /the audit office is yours to design/i]);
    move(game, 8, 1);
    const before = ['pm', 'ca'].map(id => game.state.actors[id]!.loyalty);
    const { heard } = play(game, 'term-nomination', pm);
    expect(heard).toMatch(/someone from the Movement to run Health/);
    expect(deals(game)).toEqual({ ca: 'first', pm: 'first' });
    expect(chairs(game)).toEqual({ education: 'ca', health: 'pm' });
    expect(['pm', 'ca'].map(id => game.state.actors[id]!.loyalty)).toEqual(before);
    expect(game.state.flags['coalition_offer.ca']).toBe('accepted');
    // the offer accepted is a lasting point of the Alliance's opinion (the scene's token); the coalition term reads that opinion
    expect(game.state.actors.ca!.base.loyalty).toBeGreaterThan(Game.newGame(content).state.actors.ca!.base.loyalty);
  });

  it('three allies cannot all have their first choice: Education is asked for by the Front, Faith and Family and the Alliance', () => {
    // the default list, "as promised": in the order she secured them, later claimants fall back or lose
    const game = threeAllies();
    const before = Object.fromEntries(['nf', 'fff', 'ca'].map(id => [id, game.state.actors[id]!.loyalty]));
    const { heard, chosen } = play(game, 'term-nomination', pm);
    expect(chosen.at(-1)).toMatch(/leave the list as it stands/i);
    expect(chairs(game)).toEqual({ education: 'nf', justice: 'fff', health: 'pm' });
    expect(deals(game)).toEqual({ nf: 'first', fff: 'second', ca: 'none', pm: 'first' });
    expect(heard).toMatch(/Faith and Family will stay with us.*accepted their second choice/);
    expect(heard).toMatch(/The Alliance has withdrawn its endorsement.*counted on a ministry/);
    // second: one point; none: three points and the support withdrawn, through what the election reads
    expect(game.state.actors.nf!.loyalty).toBe(before.nf);
    expect(game.state.actors.fff!.loyalty).toBe(before.fff! - 1);
    expect(game.state.actors.ca!.loyalty).toBe(before.ca! - 3);
    expect(game.state.flags).toMatchObject({ 'coalition_offer.ca': 'declined', 'coalition_offer.fff': 'accepted', 'cabinet_broken.ca': true, nf_pact: 'tekoku' });

    // whatever she settles herself, at most one of the three has Education
    for (const [pick, expected] of [
      [/education goes to the alliance's name/i, { ca: 'first', nf: 'second', fff: 'second', pm: 'first' }],
      [/education goes to faith and family's name/i, { fff: 'first', nf: 'second', ca: 'second', pm: 'first' }],
      [/helena kaval keeps education/i, { nf: 'second', fff: 'second', ca: 'none', pm: 'first' }],
    ] as [RegExp, Record<string, string>][]) {
      const settled = threeAllies();
      play(settled, 'term-nomination', [...pm, /^Education$/, pick]);
      expect(deals(settled), String(pick)).toEqual(expected);
      expect(Object.values(deals(settled)).filter(deal => deal === 'first').length).toBeLessThan(4);
      expect(['nf', 'fff', 'ca'].filter(party => deals(settled)[party] === 'first').length).toBeLessThanOrEqual(1);
    }
  });

  it('the National Front and the Vanguard collide on a security chair', () => {
    const start = () => {
      const game = fixture(6, 3, { ...acted, nf_channel: 'open' }, loyal('cv', 1));
      play(game, 'party-nf-terms', [/the port, and the survey/i]);
      move(game, 8, 1);
      return game;
    };
    // Education kept by its minister: the Front falls back to Defense, which is on the Vanguard's page
    const game = start();
    const cvBefore = game.state.actors.cv!.loyalty, nfBefore = game.state.actors.nf!.loyalty;
    play(game, 'term-nomination', [...cv, /both chairs/i, /^"Defense\."$/, /^Education$/, /helena kaval keeps education/i]);
    expect(chairs(game)).toEqual({ education: 'sitting', defense: 'nf', justice: 'cv' });
    expect(deals(game)).toEqual({ nf: 'second', cv: 'second' });
    expect(game.state.actors.nf!.loyalty).toBe(nfBefore - 1);
    expect(game.state.actors.cv!.loyalty).toBe(cvBefore + 1 - 1);
    // Defense to the Vanguard as written: the Front has nothing, and its pact is withdrawn
    const kept = start();
    const { offered } = play(kept, 'term-nomination', [...cv, /both chairs/i, /^"Defense\."$/, /^Education$/, /helena kaval keeps education/i, /^Defense$/, /defense goes to the vanguard's name/i]);
    expect(offered).toMatch(/Defense goes to the National Front's name/);
    expect(offered).toMatch(/Defense goes to the Vanguard's name/);
    expect(deals(kept)).toEqual({ nf: 'none', cv: 'first' });
    expect(kept.state.flags).toMatchObject({ nf_pact: false, nf_pact_withdrawn: 'tekoku', 'cabinet_broken.nf': true });

    // with Education free there is no collision between the two
    const free = start();
    play(free, 'term-nomination', [...cv, /both chairs/i, /^"Defense\."$/]);
    expect(deals(free)).toEqual({ nf: 'first', cv: 'first' });
  });

  it('the OPP\'s ministry is a real one: promised at 6.2, and a broken list when it gets neither chair', () => {
    const start = () => {
      const game = fixture(6, 2, { ...acted, 'bench_debt.any': true, 'bench_debt.opp': 'ministry', 'bench_debt_bill.opp': 'term_budget' }, loyal('cv', 1));
      const { heard } = play(game, 'party-coalition-calendar', [/who would you send to the cabinet, odel/i, /the ministry, then, in the next cabinet/i]);
      expect(heard).toMatch(/Justice, Interior and Labour in your next cabinet, and Intelligence if Justice is spoken for/);
      expect(game.state.flags).toMatchObject({ bench_debts: 'honoured', 'ask.opp': 'justice', 'ask.opp.fallback': 'intelligence', 'asked.nominee_opp_justice': true });
      expect(game.state.flags.opp_ministry_honoured).toBeUndefined();
      move(game, 8, 1);
      return game;
    };
    // as promised: the OPP was first, so Justice is its chair and the Vanguard's page is short of one
    const plain = start();
    play(plain, 'term-nomination', [...cv, /both chairs/i, /^"Intelligence\."$/]);
    expect(chairs(plain)).toEqual({ justice: 'opp', intelligence: 'cv' });
    expect(deals(plain)).toEqual({ opp: 'first', cv: 'second' });
    // both chairs to the Vanguard: the OPP has nothing and its list counts as broken
    const game = start();
    const before = game.state.actors.opp!.loyalty;
    play(game, 'term-nomination', [...cv, /both chairs/i, /^"Intelligence\."$/, /^Justice, Interior and Labour$/, /goes to the vanguard's name/i, /^Intelligence$/, /goes to the vanguard's name/i]);
    expect(deals(game)).toEqual({ opp: 'none', cv: 'first' });
    expect(game.state.flags.bench_debts).toBe('broken');
    expect(game.state.actors.opp!.loyalty).toBe(before - 3);
    // a party that was promised a ministry and got none thinks less of her: it brings less to the ballot
    expect(game.state.actors.opp!.loyalty).toBeLessThan(plain.state.actors.opp!.loyalty);
    expect(coalitionSupport(game.state).opp!).toBeLessThanOrEqual(coalitionSupport(plain.state).opp!);
    move(game, 8, 3);
    expect(play(game, 'term-election').heard).toMatch(/Odel Harvan: You promised my party a ministry and gave it to another name/);
  });

  it('the Capital Party bench asks Planning with Justice behind it, and an independent in its chair pushes it back', () => {
    const game = fixture(8, 1, { cp_nomination_platform: true, 'met.independent_planning': true });
    const before = game.state.actors.cp!.loyalty;
    const { heard } = play(game, 'term-nomination', [/capital party invitation/i, /file the capital party/i, /^Planning and Development$/, /name the person i met for planning/i]);
    expect(heard).toMatch(/Planning and Development\. If that is promised elsewhere, Justice, Interior and Labour/);
    expect(chairs(game)).toEqual({ planning: 'independent', justice: 'cp' });
    expect(deals(game)).toEqual({ cp: 'second' });
    // the party embraces a candidate who earned its platform (+5, lasting), and its second choice of chair costs one
    expect(game.state.actors.cp!.loyalty).toBe(before + 5 - 1);
  });

  it('a late switch betrays whichever party holds the chair', () => {
    const game = threeAllies();
    play(game, 'term-nomination', pm);
    expect(chairs(game).justice).toBe('fff');
    move(game, 8, 2);
    game.state.flags.campaign_active = true;
    const before = game.state.actors.fff!.loyalty;
    const { heard } = play(game, 'term-final-address', [/telephone the palace: the jurist/i, /telephone the palace: the specialist/i]);
    expect(heard).toMatch(/good night\.[\s\S]*microphone goes dark[\s\S]*organiser introduces Lídia Foz/);
    expect(heard).toMatch(/That chair was on a party's page/);
    expect(game.state.flags).toMatchObject({ 'cabinet.justice': 'independent', 'cabinet.justice.name': 'late_face_1', 'cabinet_betrayed.fff': true, 'cabinet_betrayed.justice': true,
      'coalition_offer.fff': 'declined', fff_endorses: 'solano', 'cabinet_deal.fff': 'none', 'cabinet.defense': 'independent' });
    expect(game.state.actors.fff!.loyalty).toBe(before - 4);
    // Defense was nobody's: free
    expect(game.state.flags['cabinet_betrayed.defense']).toBeUndefined();
    // and Faith and Family's endorsement scene no longer opens
    expect(game.availableScenes().map(scene => scene.id)).not.toContain('party-fff-endorsement');
  });

  it('Nara competes for Education, with no extra office, while older appointments still play', () => {
    const game = fixture(8, 1, { 'met.celebrity_communications': true }, loyal('pm', 2));
    const money = game.state.resources.FC;
    const { heard, offered } = play(game, 'term-nomination', [...pm, /^Education$/, /get nara luzia/i, /you can get people to come/i, /nara luzia for education/i]);
    expect(heard).toMatch(/Education · Nara Luzia/);
    expect(offered).not.toMatch(/^Communications$/m);
    expect(game.state.flags).toMatchObject({ 'cabinet.education': 'independent', 'cabinet.education.name': 'nara', nara_recruited: true });
    expect(game.state.regions.mognagna!.approval).toBeCloseTo(Game.newGame(content).state.regions.mognagna!.approval + 3);
    expect(game.state.resources.FC).toBe(money);
    expect(content.ministries.some(m => /communication/i.test(m.id))).toBe(false);
    const later = fixture(8, 2, { candidate: 'pm', 'cabinet.communications': 'celebrity' });
    expect(play(later, 'term-campaign').heard).toMatch(/Nara said to bring a sandwich/);
    // declined: nothing is written
    const no = fixture(8, 1, { 'met.celebrity_communications': true }, loyal('pm', 2));
    play(no, 'term-nomination', [...pm, /^Education$/, /get nara luzia/i, /take the tickets/i]);
    expect(no.state.flags.nara_recruited).toBeUndefined();
    expect(no.state.regions.mognagna!.approval).toBe(Game.newGame(content).state.regions.mognagna!.approval);
  });

  it('two late faces: a switch after the announcement betrays the party that holds the chair', () => {
    const running: Flags = { campaign_active: true, 'coalition_offer.cv': 'accepted' };
    const game = fixture(8, 2, { ...running, candidate: 'cv', cv_terms: 'ministries', cv_security: 'defense' }, loyal('cv', 5));
    const before = game.state.actors.cv!.loyalty;
    const { heard } = play(game, 'term-final-address', [/telephone the palace: the specialist for defense/i]);
    expect(spoke(heard, 'late_face_1') && spoke(heard, 'late_face_2')).toBe(true);
    expect(game.state.flags).toMatchObject({ 'met.late_face_1': true, 'met.late_face_2': true, 'cabinet.defense': 'independent', 'cabinet.defense.name': 'late_face_2',
      'cabinet_betrayed.cv': true, 'cabinet_betrayed.defense': true, 'coalition_offer.cv': 'declined' });
    expect(game.state.actors.cv!.loyalty).toBe(before - 4);

    expect(heard).toMatch(/Its leader will hear it on the radio/);
    expect(game.state.flags).toMatchObject({ 'cabinet.justice': 'cv', 'cabinet_deal.cv': 'second' });

    // a chair promised to nobody is free: Justice on the Movement's ticket, Defense when the Vanguard was given Intelligence
    const free = fixture(8, 2, { ...running, candidate: 'pm' }, loyal('cv', 5));
    const freeBefore = free.state.actors.cv!.loyalty;
    play(free, 'term-final-address', [/telephone the palace: the jurist/i, /telephone the palace: the specialist/i]);
    expect(free.state.flags).toMatchObject({ 'cabinet.justice': 'independent', 'cabinet.justice.name': 'late_face_1', 'cabinet.defense.name': 'late_face_2', 'coalition_offer.cv': 'accepted' });
    expect(Object.keys(free.state.flags).filter(k => k.startsWith('cabinet_betrayed'))).toEqual([]);
    expect(free.state.flags['cabinet_betrayed.cv']).toBeUndefined();
    expect(free.state.actors.cv!.loyalty).toBe(freeBefore);
    const other = fixture(8, 2, { ...running, candidate: 'cv', cv_terms: 'ministries', cv_security: 'intelligence' }, loyal('cv', 5));
    play(other, 'term-final-address', [/telephone the palace: the specialist for defense/i]);
    expect(other.state.flags['cabinet_betrayed.cv']).toBeUndefined();

    // the default route telephones nobody, and a president who is leaving meets no one
    const plain = fixture(8, 2, { ...running, candidate: 'cv', cv_terms: 'all', cv_security: 'both' });
    play(plain, 'term-final-address');
    expect(Object.keys(plain.state.flags).filter(k => k.startsWith('cabinet'))).toEqual([]);
    const retired = fixture(8, 2, { retired: true });
    const quiet = play(retired, 'term-final-address');
    expect(quiet.offered).not.toMatch(/telephone the palace/i);
    expect(retired.state.flags['met.late_face_1']).toBeUndefined();

    // the party's leader answers on election night
    const night = fixture(8, 3, { candidate: 'cv', 'cabinet_betrayed.cv': true });
    expect(play(night, 'term-election').heard).toMatch(/Ziara Keln: My conference read your new list in a newspaper/);
  });

  it('the epilogue reads the list: the chairs she settled, the party she broke with, and the list never used', () => {
    const won: Flags = { term_ending: 'reelected', election_winner: 'lara', cabinet_listed: true };
    const heard = play(fixture(8, 3, { ...won, candidate: 'cv', cv_terms: 'ministries', cv_security: 'defense', 'nominee.cv_justice': 'accepted', 'nominee.cv_defense': 'accepted',
      'cabinet.defense': 'independent', 'cabinet.defense.name': 'late_face_2', 'cabinet_betrayed.cv': true, 'cabinet_betrayed.defense': true,
      'cabinet.education': 'independent', 'cabinet.education.name': 'independent_education', 'cabinet.planning': 'sitting', 'cabinet.communications': 'celebrity' }), 'term-epilogue').heard;
    expect(heard).toMatch(/Teresa Aral takes Defense/);
    expect(heard).not.toMatch(/Bruno Sera takes Defense/);
    expect(heard).toMatch(/Eva Amaro takes Justice, Interior and Labour/);
    expect(heard).toMatch(/Marta Leal takes Education/);
    expect(heard).toMatch(/Helena Kaval heard it from you/);
    expect(heard).toMatch(/Tobias Marne keeps Planning and Development/);
    expect(heard).toMatch(/Nara Luzia signs for the Communications office/);
    expect(heard).toMatch(/The Vanguard lost its chair after the list was public/);
    const lost = play(fixture(8, 3, { term_ending: 'defeated', election_winner: 'solano', candidate: 'pm', cabinet_listed: true, 'cabinet.education': 'independent', 'cabinet.education.name': 'independent_education' }), 'term-epilogue').heard;
    expect(lost).toMatch(/It was never used/);
    expect(lost).not.toMatch(/Education goes to/);
  });
});

describe('The proposed cabinet before the count', () => {
  const light = { 'met.celebrity_communications': true, 'met.independent_education': true, nara_meeting: 'duet' };
  const recruit = [/^Education$/, /get nara luzia/i, /you can get people to come/i, /nara luzia for education/i];
  it('pitches two offices as a function of both seats and trust, without changing a signed Vanguard page', () => {
    const game = fixture(8, 1, {}, loyal('pm', 6));
    expect(wantsPair(game.state, 'pm')).toBe(true);
    game.state.actors.pm!.seats = 21;
    expect(wantsPair(game.state, 'pm')).toBe(false);
    game.state.actors.pm!.seats = 24;
    loyal('pm', 8)(game);
    expect(wantsPair(game.state, 'pm')).toBe(false);
    loyal('opp', 2)(game);
    expect(wantsPair(game.state, 'opp')).toBe(true);
    expect(wantsPair(game.state, 'cv')).toBe(false);
  });

  it('can settle a second demand across the table, and take the offer back before signing', () => {
    const game = fixture(8, 1, {}, loyal('pm', 2));
    const result = play(game, 'term-nomination', [...pm, /ask the movement about health/i, /movement down for both/i,
      /read it back/i, /hold the photograph/i, /^Planning and Development$/, /marne keeps/i]);
    expect(result.heard).toMatch(/access road[\s\S]*Both Movement names are in/);
    expect(game.state.flags['cabinet.planning']).toBe('sitting');
    expect(game.state.flags['cabinet.health']).toBe('pm');
    expect(game.state.flags['joint_campaign.pm']).toBeUndefined();
    const game2 = fixture(8,1,{},loyal('pm',2));
    play(game2, 'term-nomination', [...pm, /ask the movement about health/i, /movement down for both/i]);
    expect(game2.state.flags['joint_campaign.pm']).toBe(true);
    expect(game2.state.flags['cabinet.planning']).toBe('pm');
  });

  it('reviews a losing promise, changes the draft and announces only the corrected slate', () => {
    const game = fixture(8, 1, { ...light, 'ask.ca': 'education', 'ask.ca.fallback': 'justice', 'coalition_offer.ca': 'accepted' }, loyal('pm', 2));
    const before = game.state.regions.mognagna!.approval;
    const { heard } = play(game, 'term-nomination', [...pm, ...recruit, /^Justice, Interior/, /renata salgado keeps/i,
      /read it back/i, /hold the photograph/i, /^Education$/, /education goes to the alliance/i]);
    expect(heard).toMatch(/Education · Nara Luzia[\s\S]*Telves gets nothing[\s\S]*Education · Maria Curite/);
    expect(game.state.flags).toMatchObject({ 'cabinet.education': 'ca', 'cabinet_deal.ca': 'first', 'coalition_offer.ca': 'accepted' });
    for (const k of ['nara_recruited','cabinet.education.name','cabinet_broken.ca','draft.education']) expect(game.state.flags[k], k).toBeUndefined();
    expect(game.state.regions.mognagna!.approval).toBe(before);
  });

  it('gives Odel a second ministry only on request and loses the tour on a late betrayal', () => {
    const asks = { 'ask.opp': 'justice', 'ask.opp.fallback': 'intelligence', bench_debts: 'honoured' };
    const game = fixture(8, 1, asks, loyal('pm', 2));
    const before = game.state.regions.mognagna!.approval;
    const {heard} = play(game, 'term-nomination', [...pm, /^Justice, Interior/, /to the opp's name/i, /^Intelligence$/, /to the opp's name/i]);
    expect(heard).toMatch(/Odel sent back/);
    expect(game.state.flags).toMatchObject({ 'joint_campaign.opp': true, 'cabinet.justice': 'opp', 'cabinet.intelligence': 'opp' });
    expect(game.state.regions.mognagna!.approval).toBeCloseTo(before + 3);
    closeCabinetList(game.state);
    expect(game.state.regions.mognagna!.approval).toBeCloseTo(before + 3);
    play(game, 'term-final-address', [/jurist for justice/i]);
    expect(game.state.flags).toMatchObject({ 'joint_campaign.opp': false, 'cabinet_betrayed.opp': true, bench_debts: 'broken' });
    expect(game.state.regions.mognagna!.approval).toBeCloseTo(before);
    const plain = fixture(8, 1, asks, loyal('pm', 2));
    play(plain, 'term-nomination', pm);
    expect(plain.state.flags['cabinet.intelligence']).toBeUndefined();
  });

  it('makes it possible to lose a nominee without losing the achievement or installing her at the handover', () => {
    const game = fixture(8, 1, light, loyal('pm', 3));
    const before = game.state.regions.mognagna!.approval;
    play(game, 'term-nomination', [...pm, ...recruit]);
    expect(game.state.regions.mognagna!.approval).toBeCloseTo(before + 5);
    const air = play(game, 'term-campaign', [/cancel the phone/i, /find somebody else/i]);
    expect(air.heard).toMatch(/Take my name off the list/);
    expect(game.state.flags).toMatchObject({ 'cabinet.education': 'vacant', nara_exit: 'script' });
    expect(game.state.flags['standing.naraTour.approval.mognagna']).toBeUndefined();
    expect(game.state.regions.mognagna!.approval).toBeLessThan(before);
    expect(termAchievements(game.state)).toContain('shot');
    const ending = fixture(8, 3, { ...game.state.flags, term_ending: 'reelected', election_winner: 'lara' });
    expect(play(ending, 'term-epilogue').heard).not.toMatch(/Nara Luzia takes Education/);
    expect(ending.state.flags['legacy.education']).toBe('vacant');
  });

  it('a contested return, a public inquiry and a legitimate win give different answers from Nara', () => {
    for (const [cause, result] of [['installed','declined'],['death','pending'],['won','nara']]) {
      const game = fixture(8,3,{ candidate:'pm',term_ending:'reelected',election_winner:'lara',cabinet_listed:true,
        'cabinet.education':'independent','cabinet.education.name':'nara',nara_recruited:true,
        ...(cause === 'installed' ? {return_outcome:'installed',return_winner:'solano'} : cause === 'death' ? {rival_dead:'lucas'} : {}) });
      const {heard} = play(game, 'term-epilogue');
      expect(game.state.flags['legacy.education']).toBe(result);
      expect(heard.includes('Nara Luzia takes Education')).toBe(cause === 'won');
    }
  });

  it('distinguishes a licensed song from an endorsement and keeps a concert out of school results', () => {
    const game = fixture(3, 3);
    play(game, 'p2-festival', [/I'll go/i, /no money this year/i, /sing the chorus/i]);
    expect(game.state.flags).toMatchObject({ 'met.celebrity_communications': true, nara_meeting: 'duet' });
    const visit = (picks: RegExp[]) => {
      const radio = fixture(7, 3, { ...game.state.flags });
      const result = play(radio, 'term-delivery-late', picks);
      expect(result.heard).toMatch(/other version has you singing/);
      return radio.state;
    };
    const licensed = visit([/take her name off/i]);
    const endorsed = visit([/let me ask her/i, /suspense/i]);
    expect(licensed.flags.nara_spot).toBe('music');
    expect(endorsed.flags.nara_spot).toBe('breakfast');
    expect(endorsed.regions.mognagna!.approval).toBeCloseTo(licensed.regions.mognagna!.approval + 1);
    expect(endorsed.regions.mognagna!.education).toBe(licensed.regions.mognagna!.education);
    const skipped = fixture(7, 3);
    expect(play(skipped, 'term-delivery-late').offered).not.toMatch(/take her name off/i);
  });

  it('lets the same public answer cost Lara a rally if it contradicts her private pitch', () => {
    const interview = (pitch: RegExp) => {
      const game = fixture(8, 1, light, loyal('pm', 3));
      const education = game.state.regions.mognagna!.education;
      play(game, 'term-nomination', [...pm, /^Education$/, /get nara luzia/i, pitch, /nara luzia for education/i]);
      const { heard } = play(game, 'term-campaign', [/answer that question myself/i, /wanted her voters/i]);
      expect(game.state.flags).toMatchObject({ 'cabinet.education.name': 'nara', nara_defence: 'votes' });
      expect(game.state.regions.mognagna!.education).toBe(education);
      return { heard, approval: game.state.regions.mognagna!.approval };
    };
    const direct = interview(/you can get people/i);
    const outsider = interview(/someone from outside/i);
    expect(direct.heard).toMatch(/almost word for word/i);
    expect(outsider.heard).toMatch(/cancels the joint appearance/i);
    expect(direct.approval).toBeCloseTo(outsider.approval + 3);
  });

  it('lets the teachers answer a campaign single when posts are unfilled or Kaval resigned', () => {
    const single = (funded: boolean, resigned = false) => {
      const game = fixture(8, 2, { candidate: 'pm', 'cabinet.education.name': 'nara',
        'initiative.basic_education': funded, kaval_resigned: resigned });
      const { heard } = play(game, 'term-campaign', [/play the single/i]);
      expect(heard.includes('reads out the vacancies')).toBe(!funded || resigned);
      return game.state.regions;
    };
    const staffed = single(true);
    for (const other of [single(false), single(true, true)]) {
      expect(staffed.ibicui!.approval).toBeCloseTo(other.ibicui!.approval + 3);
      expect(staffed.tekoku!.approval).toBeCloseTo(other.tekoku!.approval + 4);
    }
  });

  it('makes the teachers’ question consequential once the political office is public', () => {
    const prepare = () => fixture(8, 2, {
      candidate: 'pm', 'cabinet.education': 'independent', 'cabinet.education.name': 'nara',
      cabinet_closed: true, nara_recruited: true, service_public: true, nara_pitch: 'crowd',
    });
    const accepted = prepare();
    const before = accepted.state.resources.FC;
    play(accepted, 'term-campaign', [/play the single/i, /give her the line/i]);
    expect(accepted.state.flags.nara_testimony).toBe(true);
    expect(accepted.state.flags.nara_exit).toBeUndefined();
    expect(accepted.state.resources.FC).toBeCloseTo(before);
    const refused = prepare();
    play(refused, 'term-campaign', [/answer that question myself/i, /wanted her voters/i, /matter for the senate/i]);
    expect(refused.state.flags).toMatchObject({ nara_exit:'officers', 'cabinet.education':'vacant' });
    expect(refused.state.resources.FC).toBeCloseTo(before);
    const broke = prepare();
    broke.state.resources.FC = 0;
    play(broke, 'term-campaign', [/answer that question myself/i, /publish the qualifications/i, /give her the line/i]);
    expect(broke.state.flags).toMatchObject({ nara_air: 'candid', nara_defence: 'directors', nara_testimony: true });
    expect(broke.state.resources.FC).toBe(0);
  });

  it('lets Daur use a fragile pact for two jobs while an existing endorsement stays on the table', () => {
    const game = fixture(8, 1, { 'ask.nf':'education', 'ask.nf.fallback':'defense', nf_pact:'tekoku',
      'ask.ca':'education', 'ask.ca.fallback':'justice', 'coalition_offer.ca':'accepted' }, loyal('pm', 7));
    loyal('nf', 0)(game);
    const result = play(game, 'term-nomination', [...pm, /ask daur why/i, /put vilas at education/i]);
    expect(result.heard).toMatch(/pension society/);
    expect(game.state.flags).toMatchObject({ 'joint_campaign.nf':true, 'cabinet.education':'nf',
      'cabinet.defense':'nf', 'cabinet.justice':'ca', 'cabinet_deal.ca':'second', 'coalition_offer.ca':'accepted' });
  });

  it('books a single specialist and rewards a government that already funded the service', () => {
    const playHour = (paid:boolean) => {
      const game=fixture(8,2,{candidate:'pm', 'cabinet.health.name':'independent_health', 'cabinet.intelligence.name':'independent_intelligence','initiative.public_health':paid});
      const before=game.state.regions.mognagna!.approval;
      const {offered}=play(game,'term-campaign',[/continue with the public/i,/vidal at the clinic/i,/nuno sá with/i]);
      expect(offered).toMatch(/Nuno Sá/);
      expect(game.state.flags.regional_hour).toBe('vidal');
      return game.state.regions.mognagna!.approval - before;
    };
    expect(playHour(true)).toBeCloseTo(5);
    expect(playHour(false)).toBeCloseTo(1);
  });
});
