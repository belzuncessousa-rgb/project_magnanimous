/// <reference types="node" />
// Scene skeletons of chapters 7 and 8 (docs/story/arcs/_MERGED-PROPOSAL.md, section F): what the record shows, the
// election and what follows. Every new or changed scene is reached, finishes on every branch, and reads the flags the
// earlier chapters write with a defined result when they are unset.
import { describe, expect, it } from 'vitest';
import { content, runRoute } from './harness';
import { randomWalk, type Walk } from './random-walk';
import { Game } from '../../src/game/game';
import { evaluateCrises, type CrisisDef } from '../../src/core/crisis';
import { resolveVote } from '../../src/game/politics';
import { countElection } from '../../src/game/term';
import { coalitionSupport } from '../../src/game/election';
import { RECORD_TUNING, caseSource, faithAllied, foreignStance, mondrathTension, partnershipStage, prepareRecordTurn, resolveCaseLists, sphereRecord, vanguardRecord } from '../../src/game/record';
import { createState } from '../../src/core/world';
import type { GameState } from '../../src/core/types';

type Flags = Record<string, string | number | boolean>;

/** Turns played before chapter.turn, plus one: the engine's turnIndex at the start of that turn. */
function turnIndexAt(chapter: number, turn: number): number {
  let index = 1;
  for (const c of content.chapters) for (const t of c.turns) { if (c.id < chapter || (c.id === chapter && t.turn < turn)) index++; }
  return index;
}

/** A fixture: the calendar jumps to chapter.turn with the given flags, as if the earlier chapters had written them. */
function startAt(chapter: number, turn: number, flags: Flags = {}, more?: (game: Game) => void) {
  return (game: Game) => {
    const s = game.state;
    Object.assign(s.flags, { tutorial_done: true, first_budget_signed: true, second_budget_signed: true, budget_outcome: 'flat', budget_ceiling: 0 }, flags);
    for (const m of content.ministries) s.flags['budget.' + m.id] ??= m.tiers.low ? 'low' : 'cut';
    s.chapter = chapter; s.turn = turn; s.turnIndex = turnIndexAt(chapter, turn);
    more?.(game);
    game.startTurn();
  };
}

/** Play one scene directly with preferences; returns what was chosen and heard. */
function play(game: Game, id: string, prefs: RegExp[] = [], hear?: RegExp) {
  const runner = game.startScene(id);
  const chosen: string[] = [], heard: string[] = [];
  const left = [...prefs];
  for (let step = 0; step < 3000; step++) {
    const item = runner.next();
    if (item.type === 'prose' && hear) {
      const line = `${item.prose.speaker ? item.prose.speaker + ': ' : ''}${item.prose.text}`;
      if (hear.test(line)) heard.push(line);
    }
    if (item.type === 'end') { expect(runner.warnings, id).toEqual([]); game.completeScene(id, item.nextScene); return { chosen, heard }; }
    if (item.type === 'ui' && item.arg === 'election-count') countElection(game.state);
    if (item.type === 'ui' && item.action === 'vote') { const bill = content.bills.find(b => b.id === item.arg); if (bill) resolveVote(game.state, bill, {}); }
    if (item.type === 'choices') {
      const options = item.options.filter(o => o.affordable && !o.locked);
      let pick = undefined as (typeof options)[number] | undefined;
      for (let i = 0; i < left.length && !pick; i++) { pick = options.find(o => left[i]!.test(o.choice.label)); if (pick) left.splice(i, 1); }
      pick ??= options.find(o => /finish|enough|leave|return|continue|keep|ready|close/i.test(o.choice.label)) ?? options[0]!;
      chosen.push(pick.choice.label);
      runner.choose(pick.index);
    }
  }
  throw new Error(`${id} did not finish`);
}

const available = (game: Game) => game.availableScenes().map(scene => scene.id);
const fixture = (chapter: number, turn: number, flags: Flags = {}, more?: (game: Game) => void) => {
  const game = Game.newGame(content);
  startAt(chapter, turn, flags, more)(game);
  return game;
};

// ---------------------------------------------------------------------------------------------------------------
// Faces: flag sets that open the gated faces of the late scenes. Each walk takes one, by its seed.

const FACES: Flags[] = [
  {},
  // a government that built, reformed and kept its people
  { great_project: 4, project1_awarded: 4, project1_operating: 4, 'control.project1': 'state', great_project2: 2, project2_awarded: 2, 'control.project2': 'mixed',
    hub_partner: 'strawberry', tech_partner: 'federation', veldmoor_exchange: 'accepted', grad_student: 'come_back',
    'initiative.public_health': true, 'initiative.basic_education': true, 'initiative.transfers': true, pec_passed: true, tax_reformed: 1,
    labor_compact: true, port_settlement: 'compact', files_outcome: 'opened', bench_debts: 'honoured', amanda_status: 'witness',
    cartel_line: 'pressure', informants: 2, 'security_coop.federation': 'limited', debt_bonds: true, nf_pact: true, cv_price: 'signed',
    arenza_terms: 'signed', celia_visits: 2, communion_kitchens: 'offered', day_off: 'taken', 'bond.lucas': 2, 'bond.solano': 2, fff_negotiating_relationship: true },
  // a market president her party may refuse, in debt to a great power, with a paper in the Ledger's hands
  { tax_reformed: 2, 'pm_market.tax': true, 'pm_market.veto': true, 'constitution.veto': 'line_item', 'constitution.finance': 'retention', term_districts: 'public',
    'control.port_authority': 'private', port_authority_sold: true, export_agreement: 'concession', private_coinvestment: true, port_settlement: 'plain',
    debt_creditor: 'zharan', zharan_financing: true, lara_benefit: 2, own_file: 'pending', anticorruption_formed: true, salgado_resigned: true,
    files_outcome: 'sealed', bench_debts: 'broken', amanda_status: 'resigned', cartel_line: 'ignore', cartel_accommodation: 2, cartel_backed: 'piranhas',
    kaval_resigned: true, celia_died: true, great_project: 1, project1_held: true, cv_price: 'warned', faith_concession: 'curriculum', arenza_terms: 'signed' },
  // a hard line: the Fund's sale list, a compact with the army, the curriculum question, the occupation
  { fund_privatisation: true, files_outcome: 'compact', bench_debts: 'renegotiated', amanda_status: 'estranged', crisis_cartel_war: true, cartel_war: true,
    cartel_line: 'pressure', informants: 1, faith_concession: 'curriculum', kaval_letter: 'held', coronel_pact: true, 'initiative.judicial': true,
    mognagna_title: 'held', crisis_avros: true, avros_outcome: 3, corruption: 3, great_project: 6, project1_awarded: 6, great_project2: 3,
    'constitution.immunity': 'president', minimum_wage: 'raised', cv_price: 'declined', arenza_terms: 'signed', strait_port_terms: 'capacity_requested' },
  // a quiet government: nothing built, nothing owed, the files never answered
  { debt_repudiated: 'odious', nf_pact: 'curriculum', crisis_cartel_dominance: true, cartel_dominance: true,
    cartel_accommodation: 1, press_story: 'published', lara_benefit: 1, lara_benefit_exposed: true, amanda_status: 'moved_on', port_appointed: 'opp', debt_default: true },
  // the Federation's bridge loan, the curated files, a clean ledger
  { debt_creditor: 'federation', files_outcome: 'curated', amanda_status: 'shield', great_project: 2, project1_awarded: 2, project1_operating: 2,
    hub_partner: 'university', tech_partner: 'zharan', 'initiative.higher_ed': true, celia_gift: 'church', brother_permit: 'asked', mother_visits_promised: true,
    'control.health': 'private', tax_reformed: 2, accountant_review: 'receipt', domestic_monitoring: true, faith_concession: 'curriculum', files_petition: true },
];

/**
 * A second walk with a sound generator. The shared walk (random-walk.ts) multiplies past 2^53, so its draws lose
 * their low bits and are always even: every choice between two, four or eight options takes the first one. It is
 * still run below, as the common check; the branches of these chapters are covered by this walk, which is the same
 * loop with a 32-bit generator (mulberry32).
 */
function soundWalk(seed: number, untilChapter: number, setup?: (game: Game) => void): Walk {
  const game = Game.newGame(content);
  setup?.(game);
  let a = (seed + 1) * 0x9e3779b1;
  const pick = (n: number) => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * n);
  };
  const played = new Set<string>(), trail = new Set<string>(), warnings: string[] = [];
  for (let turn = 0; turn < 40 && !game.state.ended && game.state.chapter <= untilChapter; turn++) {
    for (let guard = 0; guard < 80; guard++) {
      const open = game.availableScenes().filter(scene => !game.isLocked(scene));
      if (!open.length) break;
      const scene = game.forcedScene() ?? open[pick(open.length)]!;
      const runner = game.startScene(scene.id);
      let ended = false;
      for (let step = 0; step < 4000 && !ended; step++) {
        const item = runner.next();
        if (item.type === 'end') {
          warnings.push(...runner.warnings.map(w => `${scene.id}: ${w}`));
          for (const t of runner.trail) trail.add(`${scene.id}/${t}`);
          game.completeScene(scene.id, item.nextScene);
          played.add(scene.id);
          ended = true;
        } else if (item.type === 'choices') {
          const options = item.options.filter(o => o.affordable && !o.locked);
          if (!options.length) throw new Error(`${scene.id}: no option can be taken at ${runner.currentBeat} (seed ${seed})`);
          runner.choose(options[pick(options.length)]!.index);
        } else if (item.type === 'ui') {
          if (item.action === 'vote') { const bill = content.bills.find(b => b.id === item.arg); if (bill) resolveVote(game.state, bill, {}); }
          else if (item.action === 'open' && item.arg === 'election-count') countElection(game.state);
        }
      }
      if (!ended) throw new Error(`${scene.id} did not finish (seed ${seed}, at ${runner.currentBeat})`);
    }
    if (game.state.ended) break;
    expect(game.canEndTurn(), `turn ${game.state.chapter}.${game.state.turn} can end (seed ${seed})`).toBe(true);
    game.endTurn();
  }
  return { played, trail, warnings, game };
}

const faceSetup = (seed: number) => startAt(7, 1, FACES[seed % FACES.length]!, game => {
  // spread the walks over both Arenzan governments, rich and poor treasuries, a hostile Movement, weak cartels
  game.state.flags['roll.arenza_election'] = seed % 2 ? 0.2 : 0.8;
  game.state.resources.FC = seed % 3 === 0 ? 40 : 400;
  if (seed % 5 === 0) game.state.actors.pm!.base.loyalty -= 8;
  if (seed % 4 === 0) game.state.actors.cartels!.capacity = 35;
  // the Front's service agreement of 4.2 on every other walk: the endorsement (8.2) needs it or the 7.1 call to Muul, and
  // few random walks are still campaigning at 8.2, so the call alone left that scene to chance (revision pass)
  if (seed % 2 === 1) game.state.flags.fff_negotiating_relationship = true;
});

// 250 and 310 are the walks that speak about accountability in the last address (about one random walk in eighty does)
const SEEDS = [...Array.from({ length: 240 }, (_, i) => i), 250, 310];
let walks: Walk[] | undefined;
const allWalks = () => (walks ??= SEEDS.map(seed => soundWalk(seed, 8, faceSetup(seed))));
let shared: Walk[] | undefined;
const sharedWalks = () => (shared ??= Array.from({ length: 24 }, (_, seed) => randomWalk(seed, 8, faceSetup(seed))));

/** Scenes this pass wrote or changed, by the slot where they are offered. */
const SKELETONS: Record<string, string[]> = {
  '7.1': ['term-record-review', 'term-treasury-late', 'term-hub-intake'],
  '7.2': ['term-case-lists', 'term-families-close', 'term-katanai-terms', 'term-late-services', 'term-late-family', 'diplomacy-arenza-delegation', 'diplomacy-arenza-charter'],
  '7.3': ['term-delivery-late', 'region-mognagna-title-report', 'term-case'],
  '8.1': ['term-nomination', 'term-public-record', 'term-hearing'],
  '8.2': ['term-hearing-finding', 'term-campaign', 'term-campaign-ibicui', 'term-campaign-mognagna', 'term-campaign-tekoku', 'term-campaign-tapira', 'term-campaign-ibira',
    'term-forum', 'party-fff-endorsement', 'term-final-address', 'term-other-lectern'],
  '8.3': ['term-election', 'term-runoff', 'term-last-afternoon', 'term-epilogue'],
};

/** Gated faces and sections (scene/beat with a choice in it) that a walk must have entered. */
const SECTIONS = [
  'term-record-review/stand', 'term-record-review/keln', 'term-record-review/muul', 'term-record-review/telves', 'term-record-review/ledger',
  'term-treasury-late/lawyers', 'term-treasury-late/zharan', 'term-treasury-late/federation', 'term-treasury-late/fund', 'term-treasury-late/savers', 'term-treasury-late/kept',
  'term-case-lists/decide', 'term-families-close/solano', 'term-katanai-terms/compact', 'term-katanai-terms/market',
  'term-late-services/letter', 'term-late-services/curriculum', 'term-late-family/without-her', 'diplomacy-arenza-delegation/leiva',
  'region-mognagna-title-report/opening', 'region-mognagna-title-report/registrar',
  'term-forum/green-room', 'term-final-address/topics', 'term-final-address/accountability', 'term-last-afternoon/archive-box',
];

describe('Chapters 7 and 8: every branch reaches an exit', () => {
  it('two hundred and forty random walks from 7.1 finish every scene they open, with no runner warning', () => {
    for (const walk of allWalks()) expect(walk.warnings).toEqual([]);
  });

  it('the shared seeded walk finishes too, from the same fixtures', () => {
    for (const walk of sharedWalks()) {
      expect(walk.warnings).toEqual([]);
      expect(walk.game.state.flags.term_ending).toBeTruthy();
    }
  });

  it('every skeleton scene of these chapters is reached by a walk', () => {
    const played = new Set(allWalks().flatMap(walk => [...walk.played]));
    for (const id of Object.values(SKELETONS).flat()) expect(played.has(id), id).toBe(true);
  });

  it('every gated face and section is entered by a walk', () => {
    const trail = [...new Set(allWalks().flatMap(walk => [...walk.trail]))];
    for (const section of SECTIONS) expect(trail.some(step => step.startsWith(section + ':')), section).toBe(true);
  });

  it('every walk reaches an ending, and the words of the record are written for its epilogue', () => {
    for (const walk of allWalks()) {
      const f = walk.game.state.flags;
      expect(f.term_ending, 'an ending').toBeTruthy();
      for (const key of ['abroad', 'economy_direction', 'economy_outcome', 'democracy', 'corruption', 'social', 'security', 'cartels', 'debt', 'debt_holder', 'personal']) {
        expect(typeof f['record.' + key], key).toBe('string');
      }
    }
  });

  it('the whole calendar still plays from the inauguration on the default route, through every required scene of 7 and 8', () => {
    const trace = runRoute({});
    expect(trace.warnings).toEqual([]);
    for (const id of ['term-record-review', 'term-case-lists', 'term-delivery-late', 'term-nomination', 'term-public-record', 'term-epilogue']) expect(trace.played, id).toContain(id);
    const f = trace.game.state.flags;
    // the default answers are the non-committal ones: nothing here moves the count
    expect(f.record_focus).toBe('undecided');
    expect(f.case_lists).toBe('hold');
    expect(f.rt_status).toBe('active');
    expect(f.bp_status).toBe('active');
    expect(f.final_address).toBe('brief');
    expect(f.address_asked).toBeUndefined();
    expect(Object.keys(f).filter(key => key.startsWith('coalition_offer.'))).toEqual([]);
    // the Faith and Family Front favours Solano when nobody allied with it (author, 1 December)
    expect(f.fff_endorses).toBe('solano');
  });
});

// ---------------------------------------------------------------------------------------------------------------

describe('Rhythm: at least one required scene in every turn of chapters 7 and 8', () => {
  const turns: [number, number][] = [[7, 1], [7, 2], [7, 3], [8, 1], [8, 2], [8, 3]];
  it.each(FACES.map((face, index) => [index, face] as const))('face %i', (_index, face) => {
    const game = fixture(7, 1, face);
    for (const [chapter, turn] of turns) {
      if (game.state.ended || game.state.flags.term_ending) break;
      expect([game.state.chapter, game.state.turn]).toEqual([chapter, turn]);
      expect(game.pendingRequired().length, `${chapter}.${turn}`).toBeGreaterThan(0);
      for (let i = 0; i < 40; i++) {
        const next = game.forcedScene() ?? game.pendingRequired()[0];
        if (!next) break;
        play(game, next.id);
      }
      if (!game.state.ended) { expect(game.canEndTurn()).toBe(true); game.endTurn(); }
    }
    expect(game.state.flags.term_ending).toBeTruthy();
  });

  it('a president who is not standing still has a required scene at 8.2 and 8.3', () => {
    const game = fixture(8, 2, { retired: true });
    expect(game.pendingRequired().map(scene => scene.id)).toContain('term-final-address');
    play(game, 'term-final-address');
    game.endTurn();
    expect(game.pendingRequired().map(scene => scene.id)).toContain('term-last-afternoon');
  });
});

describe('7.1 the record review', () => {
  it('names the nomination risk to a market president one turn before the delegates answer, and to nobody else', () => {
    const risk = fixture(7, 1, { 'pm_market.tax': true, 'pm_market.veto': true }, game => { const pm = game.state.actors.pm!; pm.base.loyalty -= 8; pm.loyalty = -2; });
    expect(play(risk, 'term-record-review', [], /come home without the nomination|what the Capital Party would do/).heard).toHaveLength(2);
    const none = fixture(7, 1);
    expect(play(none, 'term-record-review', [], /come home without the nomination/).heard).toHaveLength(0);
  });

  it('the bench hub takes two conversations and no third', () => {
    const game = fixture(7, 1, { labor_compact: true });
    const { chosen } = play(game, 'term-record-review', [/call ziara keln/i, /raise it now/i, /call pastor kerner muul/i, /bring the text/i, /call roan telves/i]);
    expect(chosen.filter(label => /^call /i.test(label))).toHaveLength(2);
    const f = game.state.flags;
    expect(f.benches_asked).toBe(2);
    expect(f['coalition_offer.cv']).toBe('accepted');
    expect(f['coalition_offer.fff']).toBe('accepted');
    expect(f['coalition_offer.ca']).toBeUndefined();
    // the national wage is its own fact, and the Vanguard's price is written once
    expect(f.minimum_wage).toBe('raised');
    expect(f.cv_price).toBe('signed');
    expect(f.port_settlement).toBeUndefined();
  });

  it('Keln reads what Lara answered Marco at 6.3 and does not overwrite it; a warned Marco keeps her away', () => {
    const declined = fixture(7, 1, { cv_price: 'declined', labor_compact: true });
    const heard = play(declined, 'term-record-review', [/call ziara keln/i, /raise it in steps/i], /one clause of it/).heard;
    expect(heard).toHaveLength(1);
    expect(declined.state.flags.cv_price).toBe('declined');
    expect(declined.state.flags.minimum_wage).toBe('indexed');
    const warned = fixture(7, 1, { cv_price: 'warned', labor_compact: true });
    const { chosen, heard: absent } = play(warned, 'term-record-review', [/call ziara keln/i], /keln sent nobody/i);
    expect(absent).toHaveLength(1);
    expect(chosen.some(label => /keln/i.test(label))).toBe(false);
  });

  it('Amanda attends by her status, and the Ledger calls only when a paper exists', () => {
    const phone = play(fixture(7, 1, { amanda_status: 'moved_on' }), 'term-record-review', [], /speaker telephone from her new office|asks how to spell Fontes/);
    expect(phone.heard).toHaveLength(1);
    expect(phone.heard[0]).toMatch(/speaker telephone/);
    // her own office scene at 7.2 needs her still to be on the staff
    expect(available(fixture(7, 2, { amanda_private_contact: true }, g => { g.state.completedScenes.push('p1-first-night'); }))).toContain('personal-amanda-office');
    expect(available(fixture(7, 2, {}, g => { g.state.completedScenes.push('p1-first-night'); }))).not.toContain('personal-amanda-office');
    expect(available(fixture(7, 2, { amanda_private_contact: true, amanda_status: 'resigned' }, g => { g.state.completedScenes.push('p1-first-night'); }))).not.toContain('personal-amanda-office');
    const here = play(fixture(7, 1, { amanda_status: 'witness' }), 'term-record-review', [], /Amanda Troes sits|chair at the end of the table is empty|That was the Ledger.*given them a document/);
    expect(here.heard.join(' ')).toMatch(/Amanda Troes sits/);
    expect(here.heard.join(' ')).not.toMatch(/Ledger/);
    const game = fixture(7, 1, { amanda_status: 'resigned', lara_benefit: 2, avros_charged: true, domestic_monitoring: true });
    const gone = play(game, 'term-record-review', [/call the owner/i], /Amanda Troes sits|chair at the end of the table is empty|That was the Ledger.*given them a document/);
    expect(gone.heard.join(' ')).toMatch(/chair at the end of the table is empty/);
    expect(gone.heard.join(' ')).toMatch(/Ledger/);
    expect(game.state.flags.press_story).toBe('held');
    expect(game.state.flags.press_pressured).toBe(true);
    // D1: while Avros keeps his chair he keeps the receipt. The Ledger has no document, and he sends word instead
    const held = play(fixture(7, 1, { amanda_status: 'resigned', lara_benefit: 2 }), 'term-record-review', [], /That was the Ledger.*given them a document|keeps his papers in order/);
    expect(held.heard.join(' ')).not.toMatch(/Ledger/);
    expect(held.heard.join(' ')).toMatch(/keeps his papers in order/);
    const refused = fixture(7, 1, { amanda_status: 'resigned', lara_benefit: 2, avros_cousin_refused: true });
    expect(play(refused, 'term-record-review', [/no comment/i], /payment to you from the company Pelan Avros[’']s cousin runs/).heard).toHaveLength(1);
    expect(refused.state.flags.lara_benefit_exposed).toBe(true);
  });
});

describe('7.1 the late Treasury sitting', () => {
  it('the creditor face has priority and contains the surplus as its last section; paying down pays whoever holds the debt', () => {
    const game = fixture(7, 1, { debt_creditor: 'zharan' }, g => { g.state.resources.FC = 300; g.state.nation.debt = 500; });
    const { chosen, heard } = play(game, 'term-treasury-late', [/give him the lane/i, /pay down what we owe/i], /Zharan's bank/);
    expect(chosen).toHaveLength(3);
    expect(heard).toHaveLength(1);
    expect(game.state.flags.creditor_answer).toBe('granted');
    expect(game.state.flags.treasury_kept).toBe('paydown');
    expect(game.state.nation.debt).toBe(500 - RECORD_TUNING.paydown);
    expect(game.state.resources.FC).toBe(300 - RECORD_TUNING.paydown);
  });

  it('with no creditor the scene is the surplus alone, and with neither it is not offered', () => {
    const rich = fixture(7, 1, {}, g => { g.state.resources.FC = 300; });
    expect(play(rich, 'term-treasury-late').chosen[0]).toMatch(/leave a reserve/i);
    expect(rich.state.flags['legacy.reserve']).toBe(true);
    expect(rich.state.flags.creditor_answer).toBeUndefined();
    const poor = fixture(7, 1, {}, g => { g.state.resources.FC = 40; });
    expect(available(poor)).not.toContain('term-treasury-late');
  });

  it('skipped, the creditor acts on its own terms and the hub opens in borrowed rooms', () => {
    const game = fixture(7, 1, { fund_privatisation: true, project1_awarded: 2, great_project: 2 });
    play(game, 'term-record-review');
    expect(available(game)).toContain('term-hub-intake');
    game.endTurn();
    expect(game.state.flags.creditor_answer).toBe('default');
    expect(game.state.flags.hub_intake).toBe('reduced');
  });
});

describe('7.2 the case lists', () => {
  const blank = (flags: Flags, capacity: number): GameState => {
    const s = createState(content.world);
    Object.assign(s.flags, flags);
    s.actors.cartels!.capacity = capacity;
    return s;
  };
  const resolved = (flags: Flags, capacity: number) => { const s = blank(flags, capacity); resolveCaseLists(s); return [s.flags.rt_status, s.flags.bp_status]; };

  it('an organisation falls only when its investigation was backed and the cartels are weak enough', () => {
    expect(resolved({ case_lists: 'hold' }, 20)).toEqual(['active', 'active']);
    expect(resolved({ case_lists: 'both' }, RECORD_TUNING.caseBoth - 1)).toEqual(['dismantled', 'dismantled']);
    expect(resolved({ case_lists: 'both' }, RECORD_TUNING.caseBoth)).toEqual(['active', 'active']);
    expect(resolved({ case_lists: 'tree' }, RECORD_TUNING.caseOne - 1)).toEqual(['dismantled', 'active']);
    expect(resolved({ case_lists: 'piranhas' }, RECORD_TUNING.caseOne - 1)).toEqual(['active', 'dismantled']);
    // informants left in place, or a foreign liaison, raise the bar
    expect(resolved({ case_lists: 'both', informants: 2 }, RECORD_TUNING.caseBoth + RECORD_TUNING.caseHelp - 1)).toEqual(['dismantled', 'dismantled']);
  });

  it('a backed organisation, dominance and a continued deal are not cases', () => {
    expect(resolved({ case_lists: 'both', cartel_backed: 'piranhas' }, 20)).toEqual(['dismantled', 'stronger']);
    expect(resolved({ case_lists: 'both', cartel_dominance: true }, 20)).toEqual(['stronger', 'stronger']);
    expect(resolved({ case_lists: 'accommodation', cartel_accommodation: 2 }, 20)).toEqual(['accommodated', 'accommodated']);
    expect(resolved({ case_lists: 'ended' }, 20)).toEqual(['active', 'active']);
  });

  it('is required, names the acting minister after Salgado, and offers the arrangement only where one exists', () => {
    const game = fixture(7, 2, { salgado_resigned: true, cartel_accommodation: 2 }, g => { g.state.actors.cartels!.capacity = 30; });
    expect(game.pendingRequired().map(scene => scene.id)).toContain('term-case-lists');
    const { heard } = play(game, 'term-case-lists', [/the arrangement on the river holds/i], /^(Renata Salgado|Acting Justice Minister):/);
    expect(heard.every(line => line.startsWith('Acting Justice Minister'))).toBe(true);
    expect(heard.length).toBeGreaterThan(0);
    expect(game.state.flags.rt_status).toBe('accommodated');
    const plain = fixture(7, 2, {}, g => { g.state.actors.cartels!.capacity = 30; });
    const { chosen } = play(plain, 'term-case-lists', [/the arrangement on the river holds/i, /back both investigations/i]);
    expect(chosen).toEqual([expect.stringMatching(/back both/i)]);
    expect(plain.state.flags.rt_status).toBe('dismantled');
    expect(plain.state.flags.bp_status).toBe('dismantled');
  });
});

describe('7.2 the families, Katanaí, the last run, Saturday lunch, Arenza', () => {
  it('Solano is in the reading room only when the registers were opened or a compact made, and only if she goes', () => {
    const opened = fixture(7, 2, { files_outcome: 'opened' });
    play(opened, 'term-families-close', [/i'll go on thursday/i, /then i didn't see you/i]);
    expect(opened.state.flags.families_visit).toBe(true);
    expect(opened.state.flags['bond.solano']).toBe(1);
    const sealed = fixture(7, 2, { files_outcome: 'sealed' });
    const { chosen } = play(sealed, 'term-families-close', [/i'll go on thursday/i, /then i didn't see you/i]);
    expect(chosen).toHaveLength(1);
    expect(sealed.state.flags['bond.solano']).toBeUndefined();
    const letter = fixture(7, 2, { files_outcome: 'opened' });
    expect(play(letter, 'term-families-close').chosen).toHaveLength(1);
    // the promise of a next term exists only where the files stayed closed
    const waiting = fixture(7, 2, { files_petition: true });
    play(waiting, 'term-families-close', [/the next term will open them/i]);
    expect(waiting.state.flags.files_next_term).toBe(true);
    expect(play(fixture(7, 2, { files_outcome: 'curated' }), 'term-families-close', [/the next term will open them/i]).chosen[0]).not.toMatch(/next term/i);
  });

  it('Katanaí has a face by economic line, and both when both lines were taken', () => {
    const labour = fixture(7, 2, { labor_compact: true });
    expect(play(labour, 'term-katanai-terms', [/register the stoppage/i]).chosen).toHaveLength(2);
    expect(labour.state.flags.compact_enforced).toBe('both');
    expect(labour.state.flags.concession_terms).toBeUndefined();
    const market = fixture(7, 2, { tax_reformed: 2 });
    play(market, 'term-katanai-terms', [/publish them now/i]);
    expect(market.state.flags.concession_terms_public).toBe(true);
    expect(market.state.flags.compact_enforced).toBeUndefined();
    const both = fixture(7, 2, { labor_compact: true, export_agreement: 'concession', port_settlement: 'plain' });
    play(both, 'term-katanai-terms', [/seal them/i]);
    expect(both.state.flags.compact_enforced).toBe('employers_first');
    expect(both.state.flags.concession_terms).toBe('sealed');
    expect(both.state.flags.corruption).toBe(0.5);
    expect(available(fixture(7, 2))).not.toContain('term-katanai-terms');
  });

  it('the last run is offered to every government; Kaval leaves over an unkept promise or a kept timetable, and stays for a voluntary hour', () => {
    expect(available(fixture(7, 2))).toContain('term-late-services');
    const letter = fixture(7, 2, { kaval_letter: 'held', education_restore_promise: true });
    play(letter, 'term-late-services');
    expect(letter.state.flags.kaval_resigned).toBe(true);
    const restored = fixture(7, 2, { kaval_letter: 'held', education_restore_promise: true, 'budget.education': 'regular' });
    play(restored, 'term-late-services');
    expect(restored.state.flags.kaval_resigned).toBeUndefined();
    const voluntary = fixture(7, 2, { faith_concession: 'curriculum' });
    play(voluntary, 'term-late-services');
    expect(voluntary.state.flags.curriculum_answer).toBe('voluntary');
    expect(voluntary.state.flags.kaval_resigned).toBeUndefined();
    const kept = fixture(7, 2, { nf_pact: 'curriculum' });
    const before = kept.state.compass.IDEN;
    play(kept, 'term-late-services', [/it stays as agreed/i]);
    expect(kept.state.flags.kaval_resigned).toBe(true);
    expect(kept.state.compass.IDEN).toBeGreaterThan(before);
    const withdrawn = fixture(7, 2, { faith_concession: 'curriculum' });
    play(withdrawn, 'term-late-services', [/withdraw it/i]);
    expect(withdrawn.state.flags.faith_concession).toBe('withdrawn');
    // already answered at 6.2, or Kaval already gone: the section does not return
    const answered = fixture(7, 2, { faith_concession: 'curriculum', curriculum_answer: 'voluntary' });
    expect(play(answered, 'term-late-services').chosen).toHaveLength(1);
  });

  it('Saturday lunch has a version without Celia, and says the absence once', () => {
    const without = fixture(7, 2, { celia_died: true });
    expect(available(without)).toContain('term-late-family');
    const { heard } = play(without, 'term-late-family', [], /^(Celia Vento|Father|Sister):/);
    expect(heard.some(line => line.startsWith('Celia Vento'))).toBe(false);
    expect(heard.some(line => /except her chair/.test(line))).toBe(true);
    expect(without.state.flags.late_family_visit).toBe(true);
    expect(without.state.flags.celia_clinic_commitment).toBeUndefined();
    const absent = fixture(7, 2, { mother_visits_promised: true });
    expect(play(absent, 'term-late-family', [], /first time you have sat at this table|I gave up about the end of that first summer/).heard).toHaveLength(2);
    const kept = fixture(7, 2, { mother_visits_promised: true, celia_visits: 3, communion_kitchens: 'offered' });
    const lines = play(kept, 'term-late-family', [], /first time you have sat at this table|I gave up about the end of that first summer|municipal stamp/).heard;
    expect(lines).toHaveLength(1);
    expect(lines[0]).toMatch(/municipal stamp/);
  });

  it('the Leiva branch lives in the delegation; bargaining lets the charter play at 7.3', () => {
    const game = fixture(7, 1, { arenza_terms: 'signed', 'roll.arenza_election': 0.9 });
    game.state.resources.EPI = 3;
    play(game, 'term-record-review');
    game.endTurn();
    expect(game.state.flags.arenza_government).toBe('leiva');
    play(game, 'term-case-lists');
    play(game, 'diplomacy-arenza-delegation', [/widen the quota/i]);
    expect(game.state.flags.arenza_freeze).toBe('bargained');
    expect(available(game)).not.toContain('diplomacy-arenza-charter');
    game.endTurn();
    expect(available(game)).toContain('diplomacy-arenza-charter');
    // kept or lapsed: no charter under Leiva
    const kept = fixture(7, 3, { arenza_terms: 'signed', arenza_government: 'leiva', arenza_election_certified: 'leiva', arenza_freeze: 'kept' }, g => { g.state.completedScenes.push('diplomacy-arenza-delegation'); });
    expect(available(kept)).not.toContain('diplomacy-arenza-charter');
  });
});

describe('7.3 the works, the land, the committee', () => {
  it('the handover of the works is required on every route and has a face for a government that built nothing', () => {
    const nothing = fixture(7, 3);
    expect(nothing.pendingRequired().map(scene => scene.id)).toContain('term-delivery-late');
    const { heard, chosen } = play(nothing, 'term-delivery-late', [], /no works to hand over/);
    expect(heard).toHaveLength(1);
    expect(chosen[0]).toMatch(/what was not built/i);
    expect(nothing.state.flags.project_handover).toBe('unbuilt');
    expect(nothing.state.flags['legacy.handover']).toBe('unbuilt');
    const first = fixture(7, 3, { great_project: 4, project1_awarded: 4, 'legacy.reserve': true });
    const owed = play(first, 'term-delivery-late', [], /does not inherit the bill/);
    expect(owed.heard).toHaveLength(1);
    expect(first.state.flags.project_handover).toBe('finance');
  });

  it('the title report opens on the occupation and resolves a hearing ordered there in the same scene', () => {
    const game = fixture(7, 3, { coronel_pact: true, 'initiative.judicial': true });
    game.state.resources.FC = 100;
    expect(available(game)).toContain('region-mognagna-title-report');
    const { heard } = play(game, 'region-mognagna-title-report', [/open a registry hearing/i, /publish the permitted findings/i], /The panel accepted the older survey/);
    expect(game.state.flags.occupation).toBe('hearing');
    expect(game.state.flags.mognagna_title_resolution).toBe('heard');
    expect(heard).toHaveLength(1);
    expect(game.state.flags.mognagna_title_report).toBe('published');
    // left to the Governor with no title case: the scene ends after the occupation
    const left = fixture(7, 3, { coronel_pact: true });
    expect(play(left, 'region-mognagna-title-report').chosen).toHaveLength(1);
    expect(left.state.flags.occupation).toBe('left');
    // no occupation: the registrar's return plays as before
    const plain = fixture(7, 3, { mognagna_title: 'hearings', mognagna_title_resolution: 'heard' }, g => { g.state.completedScenes.push('region-mognagna-land-register'); });
    play(plain, 'region-mognagna-title-report');
    expect(plain.state.flags.occupation).toBeUndefined();
  });

  it('the committee\'s request opens from the bench, the department or the press', () => {
    const s = createState(content.world);
    expect(caseSource(s)).toBeUndefined();
    Object.assign(s.flags, { press_story: 'published', lara_benefit: 1, lara_benefit_exposed: true });
    expect(caseSource(s)).toBe('press');
    s.flags.own_file = 'pending';
    expect(caseSource(s)).toBe('department');
    Object.assign(s.flags, { crisis_avros: true, corruption: 3 });
    expect(caseSource(s)).toBe('bench');
    s.flags.own_file = 'suppressed'; s.flags.crisis_avros = false; s.flags.lara_benefit = 0;
    expect(caseSource(s)).toBeUndefined();
    const game = fixture(7, 3, { own_file: 'cooperate' });
    expect(game.state.flags.case_source).toBe('department');
    expect(play(game, 'term-case', [], /began in the anti-corruption department/).heard).toHaveLength(1);
    expect(game.state.flags.hearing_requested).toBe(true);
  });

  it('a skipped request sends the hearing ahead without the government\'s records', () => {
    const game = fixture(7, 3, { press_story: 'published', lara_benefit: 2, lara_benefit_exposed: true });
    expect(available(game)).toContain('term-case');
    play(game, 'term-delivery-late');
    game.endTurn();
    expect(game.state.flags.hearing_requested).toBe(true);
    expect(game.state.flags.hearing_records).toBe('withheld');
    expect(game.forcedScene()?.id).toBe('term-hearing');
    expect(play(game, 'term-hearing', [/answer the evidence/i], /noted as withheld/).heard).toHaveLength(1);
  });
});

describe('8.1 the hearing and the nomination', () => {
  /** The finding, played directly: [flags, PM opinion, OPP opinion] -> ending. */
  const finding = (flags: Flags, pm: number, opp: number) => {
    const game = fixture(8, 2, { hearing_answered: true, hearing_review_due: 0, ...flags }, g => { g.state.actors.pm!.loyalty = pm; g.state.actors.opp!.loyalty = opp; });
    game.state.actors.pm!.loyalty = pm; game.state.actors.opp!.loyalty = opp;
    play(game, 'term-hearing-finding');
    return game.state.flags.term_ending ?? (game.state.flags.hearing_closed ? 'closed' : 'open');
  };

  it('removal needs her own gain or heavy known arrangements, and no blocking minority', () => {
    expect(finding({ lara_benefit: 2 }, 0, 0)).toBe('removed');
    expect(finding({ lara_benefit: 1 }, 0, 0)).toBe('closed');
    expect(finding({ corruption: 4 }, 0, 0)).toBe('removed');
    expect(finding({ corruption: 3 }, 0, 0)).toBe('closed');
    // the coalition can still save her
    expect(finding({ lara_benefit: 3, corruption: 5 }, 3, 2)).toBe('closed');
    expect(finding({ lara_benefit: 3 }, 3, 1)).toBe('removed');
    // answering through counsel covers the government's arrangements, not her own gain
    expect(finding({ corruption: 5, hearing_counsel: true }, 0, 0)).toBe('closed');
    expect(finding({ lara_benefit: 2, hearing_counsel: true }, 0, 0)).toBe('removed');
  });

  it('the press is a modifier: a published story lowers the bar, a held one raises it', () => {
    expect(finding({ corruption: 3, press_story: 'published' }, 0, 0)).toBe('removed');
    expect(finding({ corruption: 4, press_story: 'held', press_pressured: true }, 0, 0)).toBe('closed');
    expect(finding({ corruption: 5, press_story: 'held', press_pressured: true }, 0, 0)).toBe('removed');
  });

  it('a resignation at the hearing records its reason', () => {
    const game = fixture(8, 1, { hearing_requested: true });
    play(game, 'term-hearing', [/sign the notice of resignation/i]);
    expect(game.state.flags.term_ending).toBe('resigned');
    expect(game.state.flags.resignation_reason).toBe('hearing');
    expect(available(game)).toEqual(['term-epilogue']);
  });

  it('a market president refused by her party reaches the Capital Party on that route, without the full platform', () => {
    const refused = (flags: Flags) => fixture(8, 1, { 'pm_market.tax': true, 'pm_market.veto': true, term_districts: 'national', ...flags }, g => {
      const pm = g.state.actors.pm!; pm.base.loyalty -= 10; pm.loyalty = -2;
    });
    const game = refused({});
    const { heard, chosen } = play(game, 'term-nomination', [/seek the popular movement/i, /take up the capital party/i, /file the capital party/i], /statement names the tax law|They want you to stand|read the Movement's statement as a recommendation/);
    expect(heard).toHaveLength(3);
    // Three picks, the plain answer on the ticket, review of the draft and signature.
    expect(chosen).toHaveLength(6);
    expect(chosen.at(-1)).toMatch(/sign it/i);
    expect(game.state.flags.nomination_refused).toBe('market');
    expect(game.state.flags.cp_nomination_platform).toBeUndefined();
    expect(game.state.flags.candidate).toBe('cp');
    // refused for another reason (no market measure): the Capital Party does not call
    const other = fixture(8, 1, { term_districts: 'national' }, g => { const pm = g.state.actors.pm!; pm.base.loyalty -= 10; pm.loyalty = -2; });
    play(other, 'term-nomination', [/seek the popular movement/i, /take up the capital party/i, /file the capital party/i]);
    expect(other.state.flags.candidate).toBeUndefined();
    expect(other.state.flags.retired).toBe(true);
  });

  it('the Vanguard invites on Keln\'s accepted offer or Marco\'s signature, and not after a warning', () => {
    const offers = (flags: Flags) => {
      const game = fixture(8, 1, flags);
      const runner = game.startScene('term-nomination');
      for (let i = 0; i < 50; i++) { const item = runner.next(); if (item.type === 'choices') return item.options.map(option => option.choice.label).join(' | '); }
      return '';
    };
    expect(offers({})).not.toMatch(/communist vanguard/i);
    expect(offers({ 'coalition_offer.cv': 'accepted' })).toMatch(/communist vanguard/i);
    expect(offers({ cv_price: 'signed' })).toMatch(/communist vanguard/i);
    expect(offers({ cv_price: 'warned', 'coalition_offer.cv': 'accepted' })).not.toMatch(/communist vanguard/i);
  });

  it('at 8.1 an unanswered petition is waiting, and an unfired brain-drain meter over its threshold sends Strawberry away', () => {
    const game = fixture(8, 1);
    expect(game.state.flags.files_outcome).toBe('waiting');
    expect(game.state.flags.strawberry_status).toBeUndefined();
    const s = createState(content.world);
    s.chapter = 8; s.turn = 1;
    const table = [{ id: 'brain_drain', threshold: 6 }];
    s.crisis.brain_drain = { meter: 5, fired: false, signalled: false };
    prepareRecordTurn(s, table);
    expect(s.flags.strawberry_status).toBeUndefined();
    s.crisis.brain_drain.meter = 7;
    prepareRecordTurn(s, table);
    expect(s.flags.strawberry_status).toBe('leaving');
    // fired: its own scene decided; an earlier turn: not yet
    const fired = createState(content.world);
    fired.chapter = 8; fired.turn = 1;
    fired.crisis.brain_drain = { meter: 9, fired: true, signalled: true };
    prepareRecordTurn(fired, table);
    expect(fired.flags.strawberry_status).toBeUndefined();
    const early = createState(content.world);
    early.chapter = 7; early.turn = 3;
    early.crisis.brain_drain = { meter: 9, fired: false, signalled: false };
    prepareRecordTurn(early, table);
    expect(early.flags.strawberry_status).toBeUndefined();
  });
});

describe('8.2 the forum, the address, the other lectern', () => {
  it('the green room comes before the cameras; Solano\'s restraint needs a bond, and moves no vote', () => {
    const warm = fixture(8, 2, { candidate: 'pm', campaign_active: true, 'bond.solano': 2, nf_pact: true });
    const { chosen, heard } = play(warm, 'term-forum', [/tekoku stays out of tonight/i], /I did not sign it|not needed in Atiaiaba/);
    expect(chosen[0]).toMatch(/tekoku stays out/i);
    expect(heard).toHaveLength(2);
    expect(warm.state.flags.solano_restraint).toBe(true);
    expect(Object.keys(warm.state.flags).filter(key => key.startsWith('campaign.'))).toEqual([]);
    const cold = fixture(8, 2, { candidate: 'pm', campaign_active: true });
    play(cold, 'term-forum', [/tekoku stays out of tonight/i]);
    expect(cold.state.flags.solano_restraint).toBeUndefined();
    expect(cold.state.flags.forum_green).toBe('truce');
  });

  it('the address is assembled from the spheres; only a stated position lets a candidate ask for the vote', () => {
    const game = fixture(8, 2, { candidate: 'pm', campaign_active: true, debt_bonds: true }, g => { g.state.completedScenes.push('term-campaign'); });
    const { heard } = play(game, 'term-final-address', [/speak about the government's record/i, /talk about kunasai abroad/i, /talk about the economy/i, /close the address/i, /ask for their vote/i],
      /kept its own counsel|bought government bonds with your savings/);
    expect(heard).toHaveLength(2);
    const f = game.state.flags;
    expect(f['address.abroad']).toBe(true);
    expect(f['address.economy']).toBe(true);
    expect(f.address_asked).toBe(true);
    // asking for the vote is approval in every state, for the day (TUNING.campaign.address)
    const plain = fixture(8, 2, { candidate: 'pm', campaign_active: true, debt_bonds: true });
    for (const region of Object.keys(game.state.regions)) expect(game.state.regions[region]!.approval).toBeCloseTo(plain.state.regions[region]!.approval + 1.5);
    expect(f.address_neighbours).toBeUndefined();
    expect(f['record.foreign']).toBeUndefined();
    // brief: nothing to ask on, nothing moves
    const brief = fixture(8, 2, { candidate: 'pm', campaign_active: true }, g => { g.state.completedScenes.push('term-campaign'); });
    expect(play(brief, 'term-final-address', [/keep it brief/i, /ask for their vote/i]).chosen.join(' ')).not.toMatch(/ask for their vote/i);
    // a president who is leaving has nothing to ask for
    const leaving = fixture(8, 2, { retired: true });
    expect(play(leaving, 'term-final-address', [/speak about the government's record/i, /talk about the economy/i, /close the address/i, /ask for their vote/i]).chosen.join(' ')).not.toMatch(/ask for their vote/i);
  });

  it('on a captured record she may keep to the published record or answer for it', () => {
    const game = fixture(8, 2, { retired: true, corruption: 4 });
    play(game, 'term-final-address', [/speak about the government's record/i, /talk about accountability/i, /i will answer for the decisions/i]);
    expect(game.state.flags['record.corruption']).toBe('captured');
    expect(game.state.flags.address_owned).toBe(true);
    expect(game.state.flags.path_hold).toBe(1);
  });

  it('names the office Lara can cite on the radio, in either speaking order and with or without longer clinic hours', () => {
    for (const funded of [true, false]) for (const servicesFirst of [true, false]) {
      const game = fixture(8, 2, { candidate: 'pm', campaign_active: true, 'initiative.public_health': funded });
      const services = /review public services/i, abroad = /talk about kunasai abroad/i;
      const topics = servicesFirst ? [services, abroad] : [abroad, services];
      const { heard } = play(game, 'term-final-address', [/speak about the government's record/i, ...topics, /close the address/i],
        /district health office|kept its own counsel/);
      expect(heard).toHaveLength(2);
      expect(heard[servicesFirst ? 0 : 1]).toMatch(/district health office/);
      expect(game.state.flags['address.services']).toBe(true);
    }
  });

  it('the rival answers the weakest sphere she addressed; a correction exists only when the record contradicts him', () => {
    const lectern = (flags: Flags, prefs: RegExp[], more?: (g: Game) => void) => {
      const game = fixture(8, 2, { candidate: 'pm', campaign_active: true, final_address: 'full', ...flags }, g => { g.state.completedScenes.push('term-campaign', 'term-final-address'); more?.(g); });
      return { game, ...play(game, 'term-other-lectern', prefs, /^(Lucas Belzens|Edvar Solano):/) };
    };
    // nothing addressed: no answer
    expect(available(fixture(8, 2, { candidate: 'pm', campaign_active: true }, g => { g.state.completedScenes.push('term-campaign', 'term-final-address'); }))).not.toContain('term-other-lectern');
    const good = lectern({ 'address.economy': true }, [/he has the fact wrong/i], g => { for (const r of Object.values(g.state.regions)) g.state.flags['baseline.output.' + r.id] = r.output / 2; });
    expect(good.heard).toHaveLength(1);
    expect(good.game.state.flags.lectern_wrong).toBe(true);
    expect(good.game.state.flags.lectern_answer).toBe('correct');
    // the correction is heard in one state: approval there, for the day
    const fresh82 = fixture(8, 2, { candidate: 'pm', campaign_active: true });
    expect(Object.keys(good.game.state.regions).filter(id => good.game.state.regions[id]!.approval > fresh82.state.regions[id]!.approval + 1)).toHaveLength(1);
    const bad = lectern({ 'address.economy': true }, [/he has the fact wrong/i, /let it stand/i], g => { for (const r of Object.values(g.state.regions)) g.state.flags['baseline.output.' + r.id] = r.output * 2; });
    expect(bad.heard).toHaveLength(1);
    expect(bad.game.state.flags.lectern_wrong).toBeUndefined();
    expect(bad.game.state.flags.lectern_answer).toBe('unanswered');
    const rival = bad.game.state.flags['record.main_rival'] === 'lucas' ? 'cp' : 'nf';
    // a charge left standing is his party's for the day: its capacity takes a shock (it fades), its rest value does not move
    expect(bad.game.state.actors[rival]!.capacity).toBe(bad.game.state.actors[rival]!.base.capacity + 2);
    // the default restates, and moves nothing
    const plain = lectern({ 'address.services': true }, []);
    expect(plain.game.state.flags.lectern_answer).toBe('restated');
    expect(Object.keys(plain.game.state.flags).filter(key => /^(campaign|popularity)\./.test(key))).toEqual([]);
  });

  it('a Front never settled with endorses Solano by 8.3 unless she allied with it', () => {
    const turn = (flags: Flags, loyalty: number) => {
      const game = fixture(8, 3, flags, g => { const fff = g.state.actors.fff!; fff.base.loyalty += loyalty - fff.loyalty; fff.loyalty = loyalty; });
      return game.state.flags.fff_endorses;
    };
    // D4 (review round 2): an alliance is an act, not an opinion level. Whatever the Front thinks of her, its pastors
    // read Solano's name unless one of the acts of the faith arc stands
    for (const loyalty of [-4, -2, 0, 3]) expect(turn({}, loyalty), String(loyalty)).toBe('solano');
    expect(turn({ fff_endorsement_counteroffer: true }, 3)).toBe('solano');
    expect(turn({ fff_endorsement_declined: true }, -4)).toBe('solano');
    for (const act of [{ fff_endorsement_announced: true }, { 'coalition_offer.fff': 'accepted' }, { pulpit_tour: true, faith_concession: 'holiday' },
      { muul_bridge: true }, { fff_deal: 'donations' }, { faith_concession: 'kitchens' }] as Flags[]) {
      expect(turn(act, -4), JSON.stringify(act)).toBeUndefined();
      expect(faithAllied(fixture(8, 3, act).state)).toBe(true);
    }
    // a concession taken back is no alliance, even after the tour
    expect(turn({ pulpit_tour: true, faith_concession: 'withdrawn' }, 2)).toBe('solano');
    // refusing Muul to his face writes it at once
    const game = fixture(8, 2, { candidate: 'pm', campaign_active: true, 'coalition_offer.fff': 'accepted' }, g => { g.state.actors.fff!.loyalty = -2; });
    game.state.actors.fff!.loyalty = -2;
    expect(available(game)).toContain('party-fff-endorsement');
    play(game, 'party-fff-endorsement', [/continue without their endorsement/i]);
    expect(game.state.flags.fff_endorses).toBe('solano');
  });

  it('no ordinary crisis fires at the 8.2 turn end, no terminal chain starts in chapter 8, and nothing is evaluated once the term has ended', () => {
    const ready = (terminal: boolean, continuation = false): CrisisDef => ({ id: 'probe', threshold: 1, terms: [{ expr: '1' }], terminal, continuation });
    const s = createState(content.world);
    s.chapter = 8; s.turn = 2; s.turnIndex = turnIndexAt(8, 2);
    expect(evaluateCrises(s, [ready(false)])).toEqual([]);
    expect(evaluateCrises(s, [ready(true)])).toEqual([]);
    s.turn = 3;
    s.flags.term_ending = 'reelected';
    expect(evaluateCrises(s, [ready(false), ready(true, true)])).toEqual([]);
    // the count is taken inside the required scenes of 8.3, so the term has always ended before that turn does
    for (const walk of allWalks()) expect(walk.game.state.flags.term_ending).toBeTruthy();
  });
});

describe('The foreign verdict: one stance, one addendum', () => {
  const blank = () => createState(content.world);
  it('gives the quiet president a named position, and each alignment its own', () => {
    const s = blank();
    expect(foreignStance(s)).toBe('limited');
    s.flags.zharan_financing = true;
    expect(foreignStance(s)).toBe('balanced');
    Object.assign(s.flags, { zharan_in_ibira: true, rail_equipment_loan_drawn: true });
    s.countries.zharan!.relation = s.countries.federation!.relation + RECORD_TUNING.alignedLead;
    expect(foreignStance(s)).toBe('zharan');
    s.flags.rail_export_order = 'reserved'; s.flags.rail_export_review = 'retained';
    expect(foreignStance(s)).toBe('dependent');
    const f = blank();
    Object.assign(f.flags, { pryce_tone: 1, fund_tone: 1, fund_deferral_turn: 20 });
    f.countries.federation!.relation = f.countries.zharan!.relation + RECORD_TUNING.alignedLead;
    expect(foreignStance(f)).toBe('federation');
  });

  it('the bloc carries its stage; the Mondrath addendum is separate from the stance', () => {
    const s = blank();
    s.flags.arenza_terms = 'signed';
    expect(partnershipStage(s)).toBe(1);
    expect(foreignStance(s)).toBe('limited');
    s.flags.arenza_charter_in_force = true;
    expect(foreignStance(s)).toBe('bloc');
    s.flags.vassel_member = true;
    expect(partnershipStage(s)).toBe(3);
    expect(mondrathTension(s)).toBe(false);
    s.flags.strait_outcome = 'standoff';
    expect(mondrathTension(s)).toBe(true);
    sphereRecord(s);
    expect(s.flags['record.abroad']).toBe('bloc');
    expect(s.flags['record.abroad.stage']).toBe(3);
    expect(s.flags['record.abroad.mondrath']).toBe(true);
  });
});

describe('8.3 the count, the call, the handover, the last page', () => {
  it('the count is explained state by state on the night it is decided, with no figures', () => {
    const game = fixture(8, 3, { candidate: 'pm', campaign_active: true });
    for (const region of Object.values(game.state.regions)) { region.compass = { ...game.state.compass }; game.state.flags['baseline.col.' + region.id] = region.col - 8; }
    const { heard } = play(game, 'term-election', [], /^Livia Harvan: .*(voted for what changed there|stayed with you|went to Lucas|went to Solano)/);
    expect(game.state.flags.election_winner).toBe('lara');
    expect(heard).toHaveLength(5);
    for (const line of heard) expect(line).not.toMatch(/\d/);
  });

  it('a president who is not standing ends with the archive box, calls the winner, and hands the folder to the successor himself', () => {
    const game = fixture(8, 3, { retired: true, 'bond.solano': 2, 'bond.lucas': 2 });
    const { chosen } = play(game, 'term-last-afternoon', [/put the transfer date/i, /everything goes to the archive/i]);
    expect(chosen).toHaveLength(2);
    expect(game.state.flags.archive_box).toBe('records');
    expect(game.state.flags.path_hold).toBe(1);
    expect(game.state.flags.term_ending).toBe('handover');
    const winner = game.state.flags.election_winner === 'lucas' ? 'Lucas Belzens' : 'Edvar Solano';
    const { heard } = play(game, 'term-epilogue', [/outstanding requests/i, /leave the folder/i], /^(Lucas Belzens|Edvar Solano): |comes up the stairs himself|You hand him the folder/);
    expect(heard.filter(line => line.startsWith(winner + ':'))).toHaveLength(2);
    expect(heard.some(line => /comes up the stairs himself/.test(line))).toBe(true);
    expect(heard.some(line => /You hand him the folder/.test(line))).toBe(true);
    expect(game.state.ended).toBe(true);
  });

  it('the handover is correct, not warm, without a bond; after re-election there is none', () => {
    const cold = fixture(8, 3, { candidate: 'pm', term_ending: 'defeated', election_winner: 'lucas', 'election.runner_up': 'lara' });
    const lines = play(cold, 'term-epilogue', [/outstanding requests/i, /leave the folder/i], /^Lucas Belzens: |comes up the stairs/).heard;
    expect(lines.join(' ')).toMatch(/My office will sign for it/);
    const again = fixture(8, 3, { candidate: 'pm', term_ending: 'reelected', election_winner: 'lara' });
    expect(play(again, 'term-epilogue', [], /comes up the stairs|Nobody comes for the folder/).heard).toHaveLength(0);
  });

  /** One default line per arc: what the last page says when the arc's flags were never written. */
  const DEFAULTS = [
    /Red Tree and the Piranhas are where they were/, /petition was received in the first year/, /Nothing is recorded as owed to any bench/,
    /twenty seats for each state/, /Tekoku is a state of the Republic/, /The churches are where they were/, /nobody signed anything new/,
    /Planning has filed its work in progress/, /Who owns what, and who is taxed, is as you found it/, /The balance is about what you found/, /owed to the Fund/,
    /signed little and owes little/, /The schools ran as before/, /your mother still waits for a Sunday visit/, /Marco Prestes voted and did not say/,
    /Amanda Troes stayed to the last day/, /he calls you President Vento/, /Edvar Solano speaks of you as he did/, /No arrangement of this government|Arrangements were made/,
    /After four years I still have to ask her/,
  ];

  it.each(['reelected', 'defeated', 'handover', 'removed', 'resigned', 'coup'])('the last page has a line for every arc and finishes on every ending, at any point of the term (%s)', ending => {
    for (const [chapter, turn] of [[3, 2], [6, 3], [8, 3]] as const) {
      const game = fixture(chapter, turn, { term_ending: ending, ...(ending === 'resigned' ? { resignation_reason: 'delegation' } : {}), ...(ending === 'reelected' ? { election_winner: 'lara' } : {}) });
      expect(available(game)).toEqual(['term-epilogue']);
      const heard: string[] = play(game, 'term-epilogue', [], /./).heard;
      for (const line of DEFAULTS) expect(heard.some(text => line.test(text)), `${ending} ${chapter}.${turn}: ${line}`).toBe(true);
      expect(game.state.ended).toBe(true);
    }
  });

  it('the last page says what each arc became when its flags are written', () => {
    const game = fixture(8, 3, { ...FACES[1], term_ending: 'defeated', election_winner: 'solano', candidate: 'pm', rt_status: 'dismantled', bp_status: 'dismantled',
      hub_intake: 'full', 'initiative.higher_ed': true, 'budget.education': 'regular', families_visit: true, marco_on_stage: true, minimum_wage: 'raised', lara_course_locked: 'hold', treasury_kept: 'reserve', project2_operating: 2 });
    const heard = play(game, 'term-epilogue', [], /./).heard.join('\n');
    for (const line of [/are in front of judges/, /registers of the old regime are open/, /Rosa Delmar read one name/, /was paid\. Nothing is owed/,
      /National Front's benches kept the paper/, /port works under an agreement both sides signed/, /national wage floor/, /Trains run from Tapira/, /hub in Atiaiaba has students/,
      /owed to Kunasaians who bought the bonds/, /left a reserve on the first page of the handover/, /hub's first class started on the day/, /Marco Prestes stood on a platform/,
      /Amanda Troes kept every notebook\. She has said she will give them/, /still takes your calls/, /done you a courtesy/, /list of the things Lara wouldn't agree to/,
      /Edvar Solano comes up the stairs himself/]) expect(heard).toMatch(line);
  });

  it('after Celia\'s death the family lunch of the last page is her husband\'s, and nobody speaks in her voice', () => {
    for (const ending of ['handover', 'reelected']) {
      const game = fixture(8, 3, { term_ending: ending, election_winner: ending === 'reelected' ? 'lara' : 'lucas', celia_died: true, late_family_visit: true, celia_call_status: 2 });
      const { heard, chosen } = play(game, 'term-epilogue', [/outstanding requests/i, /go home for lunch/i], /^(Celia Vento|Father):|Your mother brings lunch/);
      expect(heard.some(line => /Celia Vento|Your mother brings lunch/.test(line))).toBe(false);
      expect(heard.some(line => line.startsWith('Father:'))).toBe(true);
      if (ending === 'handover') expect(chosen.join(' ')).toMatch(/stay for lunch/i);
    }
  });

  it('Marco\'s kitchen has a slot at 7.1 as well as 6.3, for the route on which the farewell replaced it', () => {
    const turn = content.chapters.find(chapter => chapter.id === 7)!.turns.find(t => t.turn === 1)!;
    expect(turn.scenes).toContain('personal-marco-kitchen');
    const played = fixture(7, 1, {}, g => { g.state.completedScenes.push('p3-marco', 'personal-marco-kitchen'); });
    expect(available(played)).not.toContain('personal-marco-kitchen');
    // only on that route (draft 2 D, 6.3: "when Celia has died, personal-marco-kitchen plays at 7.1")
    const missed = fixture(7, 1, { celia_died: true }, g => { g.state.completedScenes.push('p3-marco'); });
    expect(available(missed)).toContain('personal-marco-kitchen');
    const skipped = fixture(7, 1, {}, g => { g.state.completedScenes.push('p3-marco'); });
    expect(available(skipped)).not.toContain('personal-marco-kitchen');
  });

  it('after Salgado has resigned the Justice lines of the last page are the acting minister\'s', () => {
    for (const ending of ['removed', 'resigned']) {
      const game = fixture(8, 3, { term_ending: ending, salgado_resigned: true, celia_priority_decision: 3 });
      const { heard } = play(game, 'term-epilogue', [], /^(Renata Salgado|Acting Justice Minister):/);
      expect(heard).toHaveLength(2);
      expect(heard.every(line => line.startsWith('Acting Justice Minister:'))).toBe(true);
    }
  });

  it('the death notice and the Strait bulletin carry only what was already public', () => {
    const facts = { project1_operating: 4, files_outcome: 'opened', arenza_charter_in_force: true, lara_benefit: 2, corruption: 4 };
    const fatal = fixture(6, 3, { ...facts, term_ending: 'fatal' });
    expect(available(fatal)).toEqual(['term-memorial']);
    const notice = play(fatal, 'term-memorial', [], /./).heard.join('\n');
    expect(notice).toMatch(/works that opened in her term/);
    expect(notice).toMatch(/reading room will open on Thursday/);
    expect(notice).not.toMatch(/arrangement|former firm|payment/i);
    expect(fatal.state.ended).toBe(true);
    const war = fixture(6, 3, { ...facts, term_ending: 'war' });
    expect(available(war)).toEqual(['term-strait-bulletin']);
    const bulletin = play(war, 'term-strait-bulletin', [], /./).heard.join('\n');
    expect(bulletin).toMatch(/under the charter/);
    expect(bulletin).toMatch(/draft of your October address/);
    expect(war.state.flags['record.abroad']).toBe('bloc');
    expect(war.state.ended).toBe(true);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Review round 2: the author's decisions D2, D3 and D5 at the nomination
describe('8.1 the nomination after review round 2', () => {
  const loyal = (id: string, value: number) => (g: Game) => { const a = g.state.actors[id]!; a.base.loyalty += value - a.loyalty; a.loyalty = value; };
  const both = (...fns: ((g: Game) => void)[]) => (g: Game) => fns.forEach(fn => fn(g));
  const capital = [/capital party invitation/i, /file the capital party/i];

  it('D2: on the Capital Party ticket Mertens serves out the term and the OPP turns unless the relation is very good', () => {
    const run = (flags: Flags, opp: number) => {
      const game = fixture(8, 1, { cp_nomination_platform: true, ...flags }, both(loyal('opp', opp), loyal('pm', 2)));
      const before = { opp: game.state.actors.opp!.loyalty, pm: game.state.actors.pm!.loyalty, econ: game.state.compass.ECON };
      const { heard } = play(game, 'term-nomination', capital, /Caio Mertens/);
      return { game, before, heard: heard.join(' | ') };
    };
    // a high opinion and the benches' list paid: the OPP sits the campaign out
    const good = run({ bench_debts: 'honoured', 'bench_debt.opp': 'ministry' }, 5);
    expect(good.game.state.flags).toMatchObject({ candidate: 'cp', running_mate: 'lucas', opp_ticket: 'stayed' });
    expect(good.game.state.actors.opp!.loyalty).toBe(good.before.opp);
    expect(good.heard).toMatch(/Vice President until the oath in January/);
    expect(good.heard).toMatch(/sit this campaign out/);
    // a high opinion with the list broken, or an ordinary opinion: it turns against her
    for (const turned of [run({ bench_debts: 'broken', 'bench_debt.opp': 'ministry' }, 5), run({ bench_debts: 'honoured', 'bench_debt.opp': 'deal' }, 3), run({}, 2)]) {
      expect(turned.game.state.flags.opp_ticket).toBe('turned');
      expect(turned.game.state.actors.opp!.loyalty).toBe(turned.before.opp - 4);
      expect(turned.heard).toMatch(/Vice President until the oath in January/);
      expect(turned.heard).toMatch(/carry the Movement's posters/);
    }
    // T31 / B70: filing for the Capital Party makes the Movement's bench an opposition bench and marks the compass
    expect(good.game.state.actors.pm!.loyalty).toBe(good.before.pm - 3);
    expect(good.game.state.compass.ECON).toBe(good.before.econ - 1);
    // the OPP's hostility has its consequence at the ballot: the coalition term reads its opinion of her, and a
    // party that thinks ill of her brings nothing
    const turned = run({}, 3);
    expect(turned.game.state.actors.opp!.loyalty).toBeLessThan(0);
    expect(coalitionSupport(turned.game.state).opp).toBe(0);
    expect(coalitionSupport(good.game.state).opp).toBeGreaterThan(0);
  });

  it('D3: no scene offers a withdrawal after filing', () => {
    const game = fixture(8, 2, { candidate: 'pm' });
    const { chosen } = play(game, 'term-campaign', [/withdraw/i]);
    expect(chosen.join()).not.toMatch(/withdraw/i);
    expect(game.state.flags.withdrawn).toBeUndefined();
    const writers = Object.values(content.scenes).filter(scene => /flag: withdrawn\b/.test(JSON.stringify(scene)) || /"name":"withdrawn"/.test(JSON.stringify(scene)));
    expect(writers.map(scene => scene.id)).toEqual([]);
  });

  it('D5: the Vanguard does not deny a president who acted the part, and asks two chairs', () => {
    const acted = { 'control.project1': 'state', labor_compact: true, cv_price: 'signed' };
    // its opinion of her is ordinary (below the old bar of 4): the record carries the selection
    const game = fixture(8, 1, acted, loyal('cv', 1));
    expect(vanguardRecord(game.state)).toMatchObject({ acted: true });
    expect(game.state.flags['record.vanguard']).toBe(true);
    const { heard } = play(game, 'term-nomination', [/communist vanguard invitation/i, /file the communist vanguard/i, /both chairs/i], /Ziara Keln/);
    expect(game.state.flags).toMatchObject({ candidate: 'cv', nomination_approved: true, cv_terms: 'ministries' });
    expect(heard.join(' | ')).toMatch(/without a list of demands/);
    expect(heard.join(' | ')).toMatch(/two chairs in the next cabinet/);
    // one chair is an answer too
    const one = fixture(8, 1, acted, loyal('cv', 1));
    play(one, 'term-nomination', [/communist vanguard invitation/i, /file the communist vanguard/i, /defense stays where it is/i]);
    expect(one.state.flags).toMatchObject({ candidate: 'cv', cv_terms: 'labour' });
    // each kind of act is needed: economy, social affairs, and the Vanguard itself empowered
    expect(vanguardRecord(fixture(8, 1, { labor_compact: true, cv_price: 'signed' }, loyal('cv', 1)).state).acted).toBe(false);
    expect(vanguardRecord(fixture(8, 1, { tax_reformed: 1, cv_price: 'signed' }, loyal('cv', 1)).state).acted).toBe(false);
    expect(vanguardRecord(fixture(8, 1, { tax_reformed: 1, term_districts: 'national' }, loyal('cv', 1)).state).acted).toBe(false);
    expect(vanguardRecord(fixture(8, 1, { tax_reformed: 1, term_districts: 'national' }, loyal('cv', 3)).state).acted).toBe(true);
    // she warned Marco off: no invitation, whatever the record
    expect(vanguardRecord(fixture(8, 1, { ...acted, cv_price: 'warned', 'coalition_offer.cv': 'accepted' }, loyal('cv', 5)).state).acted).toBe(false);
    // a president who did none of it and is merely liked a little is still refused by the conference
    const careless = fixture(8, 1, { labor_compact: true }, loyal('cv', 3.5));
    expect(careless.state.flags['record.vanguard']).toBeUndefined();
    play(careless, 'term-nomination', [/communist vanguard invitation/i, /file the communist vanguard/i]);
    expect(careless.state.flags.candidate).not.toBe('cv');
  });
});

describe('review round 2: endings, faith and the two squares', () => {
  const loyal = (id: string, value: number) => (g: Game) => { const a = g.state.actors[id]!; a.base.loyalty += value - a.loyalty; a.loyalty = value; };
  const all = (game: Game, id: string, prefs: RegExp[] = []) => play(game, id, prefs, /./).heard.join('\n');

  it('D5: a win on the Vanguard ticket has its own ending and leaves a seed; nobody else hears it', () => {
    const acted = { 'control.project1': 'state', tax_reformed: 1, labor_compact: true, cv_price: 'signed', minimum_wage: 'raised' };
    const won = fixture(8, 3, { ...acted, marco_platform_signed: true, candidate: 'cv', cv_terms: 'ministries', term_ending: 'reelected', election_winner: 'lara' });
    const heard = all(won, 'term-epilogue');
    for (const line of [/won a majority on the Communist Vanguard's ticket/, /government take over the projects and the companies/, /had already signed their paper/, /two names, for Justice and for Defense/,
      /checked that count tonight, Madam President/, /Marco Prestes has pinned the return/, /election gives the Vanguard four years in government/]) expect(heard).toMatch(line);
    expect(won.state.flags).toMatchObject({ 'legacy.vanguard': true, 'record.country': 'vanguard', 'legacy.course': 'vanguard' });
    const one = fixture(8, 3, { ...acted, candidate: 'cv', cv_terms: 'labour', term_ending: 'reelected', election_winner: 'lara' });
    expect(all(one, 'term-epilogue')).toMatch(/one name, for Justice, Interior and Labour/);
    // a defeat on that ticket, and a win on any other, do not get the block
    for (const flags of [{ ...acted, candidate: 'cv', term_ending: 'defeated', election_winner: 'solano' }, { ...acted, candidate: 'pm', term_ending: 'reelected', election_winner: 'lara' }] as Flags[]) {
      const other = fixture(8, 3, flags);
      expect(all(other, 'term-epilogue')).not.toMatch(/Communist Vanguard's ticket|checked that count tonight/);
      expect(other.state.flags['legacy.vanguard']).toBeUndefined();
    }
  });

  it('T30 and D9: the last page names the kind of country, and distinguishes mixed ownership and taxes from actual arrears', () => {
    const country = (flags: Flags) => { const game = fixture(8, 3, { term_ending: 'handover', election_winner: 'lucas', ...flags }); const heard = all(game, 'term-epilogue'); return { heard, flags: game.state.flags }; };
    const median = country({});
    expect(median.heard).toMatch(/kept its balance/);
    expect(median.flags['legacy.course']).toBe('balance');
    expect(median.heard).not.toMatch(/bill arrives in the next term/);
    expect(country({ 'control.port_authority': 'private', tax_reformed: 2, export_agreement: 'concession' }).heard).toMatch(/decided by those who own and invest/);
    const publicCut = country({ 'control.project1': 'state', tax_reformed: 2 });
    const privateRise = country({ 'control.port_authority': 'private', tax_reformed: 1 });
    expect(publicCut.heard).toMatch(/public enterprises and a lower tax schedule/);
    expect(privateRise.heard).toMatch(/new rates on high incomes and estates/);
    for (const route of [publicCut, privateRise]) expect(route.heard).not.toMatch(/The bill arrives in the next term/);
    const unpaid = country({ 'control.port_authority': 'private', tax_reformed: 1, arrears: 120 });
    expect(unpaid.heard).toMatch(/The bill arrives in the next term/);
    expect(unpaid.heard).not.toMatch(/for overdue bills, is blank/);
    expect(country({ 'control.project1': 'state', tax_reformed: 1 }).heard).not.toMatch(/bill arrives in the next term/);
    // the course is Amanda's line on the first page, not the narrator's verdict
    expect(country({ lara_course_locked: 'corrupt' }).heard).toMatch(/in Amanda's hand: "Every time Lara asked for an exception, I wrote down the date/);
    expect(country({ lara_course_locked: 'corrupt' }).heard).not.toMatch(/You leave these four years/);
  });

  it('B29 and B30: the two resignations open differently, and a ticket forced off the ballot says so', () => {
    expect(all(fixture(8, 1, { term_ending: 'resigned', resignation_reason: 'delegation' }), 'term-epilogue')).toMatch(/Caio Mertens: The Senate's clerk recorded the hour/);
    expect(all(fixture(8, 1, { term_ending: 'resigned', resignation_reason: 'delegation' }), 'term-epilogue')).not.toMatch(/committee's exhibits/);
    expect(all(fixture(8, 1, { term_ending: 'resigned', resignation_reason: 'hearing' }), 'term-epilogue')).toMatch(/committee's exhibits/);
    const gone = all(fixture(8, 3, { candidate: 'cp', running_mate: 'lucas', withdrawn: true, term_ending: 'handover', election_winner: 'lucas', opp_ticket: 'turned' }), 'term-epilogue');
    expect(gone).toMatch(/Lucas Belzens stood in his own/);
    expect(gone).not.toMatch(/gone back to his party|ran its own name against you/);
    expect(gone).toMatch(/OPP carried the Movement's posters/);
  });

  it('D4: the endorsement opens on an act, Durres is in the room after the tour, and the last page calls the party by its name', () => {
    const open = (flags: Flags) => available(fixture(8, 2, { candidate: 'pm', campaign_active: true, ...flags }));
    expect(open({})).not.toContain('party-fff-endorsement');
    for (const act of [{ pulpit_tour: true, faith_concession: 'holiday' }, { muul_bridge: true }, { 'coalition_offer.fff': 'accepted' }] as Flags[]) expect(open(act)).toContain('party-fff-endorsement');
    const tour = fixture(8, 2, { candidate: 'pm', campaign_active: true, pulpit_tour: true, faith_concession: 'curriculum', curriculum_answer: 'voluntary' });
    const heard = all(tour, 'party-fff-endorsement', [/ask them to endorse the published programme/i]);
    expect(heard).toMatch(/Elom Durres: Eleven churches/);
    expect(heard.match(/half a promise kept/g)).toHaveLength(1);
    // a counteroffer is not an act, but the tour was: the pastors do not go to Solano
    tour.state.chapter = 8; tour.state.turn = 3; prepareRecordTurn(tour.state);
    expect(tour.state.flags.fff_endorses).toBeUndefined();
    const last = all(fixture(8, 3, { term_ending: 'defeated', election_winner: 'solano', candidate: 'pm', fff_endorses: 'solano', nf_line: 'south', vigil_response: 'cleared' }), 'term-epilogue');
    expect(last).toMatch(/Faith and Family's pastors read Solano's name/);
    expect(last).not.toMatch(/The Front's pastors/);
    expect(last).toMatch(/a Front that talks about the South/);
    expect(last).toMatch(/Esplanade was cleared once/);
    expect(last).not.toMatch(/The churches are where they were/);
    // the Communion's payoff at the Mognagna stop
    const parish = fixture(8, 2, { candidate: 'pm', campaign_active: true, holy_visit: 'state' }, loyal('communion', 2));
    const stop = play(parish, 'term-campaign-mognagna', [/thank the parish kitchens/i], /Parish vicar/);
    expect(stop.chosen.join()).toMatch(/parish kitchens/i);
    expect(parish.state.flags).toMatchObject({ communion_stood: true });
    expect(parish.state.regions.mognagna!.approval).toBeCloseTo(fixture(8, 2, { candidate: 'pm', campaign_active: true, holy_visit: 'state' }, loyal('communion', 2)).state.regions.mognagna!.approval + 4.5);
    const none = fixture(8, 2, { candidate: 'pm', campaign_active: true }, loyal('communion', 2));
    expect(play(none, 'term-campaign-mognagna', [/thank the parish kitchens/i]).chosen.join()).not.toMatch(/parish kitchens/i);
  });

  it('D6: the rally and the vigil read correctly on a government that ignored everything', () => {
    const quiet = fixture(5, 2, {});
    const square = all(quiet, 'term-nf-rally');
    expect(square).toMatch(/Daur's invitation was never answered/);
    expect(square).toMatch(/The passages he underlined in the draft/);
    expect(square).toMatch(/nothing in force that Tekoku can spend or decide/);
    const met = fixture(5, 2, { nf_channel: 'open' });
    met.state.completedScenes.push('party-nf-solano');
    expect(all(met, 'term-nf-rally')).not.toMatch(/never answered|passages he underlined in the draft/);
    const vigil = all(fixture(5, 2, {}), 'term-crisis-vigil');
    expect(vigil).toMatch(/Neither letter was answered/);
    expect(vigil).toMatch(/Faith and Family's name on the invoice/);
    expect(vigil).toMatch(/haven't opened a single classroom there this term/);
    expect(all(fixture(5, 2, { fff_negotiating_relationship: true, 'initiative.basic_education': true }), 'term-crisis-vigil')).not.toMatch(/Neither letter was answered/);
    // B59: only a policed square gives Solano the police line; a refusal to his face gives him that
    const policed = fixture(5, 2, {});
    play(policed, 'term-nf-rally', [/square is cleared by ten/i]);
    expect(policed.state.flags['rival.solano.charge']).toBe('order');
  });
});

describe('What the election year papers can verify', () => {
  const news = (game: Game, prefix: string) => game.collectEdition().papers.flatMap(p => p.items)
    .filter(item => item.id.startsWith(prefix)).map(item => item.id.slice(prefix.length));

  it.each([true, false])('the district service record has a public or private trail (%s)', publish => {
    const flags: Flags = publish ? { late_service_public: true } : { late_service_followup: true };
    expect(news(fixture(7, 2, flags), 'n72-voice-services')).toHaveLength(publish ? 1 : 0);
    const last = play(fixture(8, 3, { ...flags, term_ending: 'handover' }), 'term-epilogue', [], /./).heard.join(' ');
    expect(last.includes('district return on the gate')).toBe(publish);
    expect(last.includes('district replies are filed')).toBe(!publish);
  });

  it.each(['kept', 'withdrawn'])('an after-school room does not settle the history exam (%s)', syllabus_answer => {
    const game = fixture(8, 3, { term_ending: 'handover', curriculum_answer: 'voluntary', syllabus_answer });
    const last = play(game, 'term-epilogue', [], /./).heard.join(' ');
    expect(last).toContain('voluntary hour after class');
    expect(last.includes('set the exam again')).toBe(syllabus_answer === 'kept');
    expect(last.includes('questions on the disputed chapters')).toBe(syllabus_answer === 'withdrawn');
  });

  it.each(['pm', 'cp'])('covers an authority answer without awarding campaign points (%s)', candidate => {
    const game = fixture(8, 2, { candidate, campaign_active: true });
    play(game, 'term-forum', [/shake his hand/i, /explain which offices/i]);
    expect(game.state.flags.forum_authority).toBe('stated');
    expect(game.state.flags.forum_answer).toBeUndefined();
    expect(news(game, 'n82-ledger-')).toEqual([candidate === 'cp' ? 'forum-cp' : 'forum']);
  });

  it.each([
    [/hear their questions/i, 'visit'], [/tell them what is still pending/i, 'honest'], [/ask marco to speak/i, 'marco'],
  ] as const)('distinguishes a visit to the school from no stop (%s)', (choice, report) => {
    const game = fixture(8, 2, { candidate: 'pm', campaign_active: true, campaign_count: 0, cv_price: 'signed' });
    expect(news(fixture(8, 2, { candidate: 'pm' }), 'n82-voice-stop-')).toEqual(['none']);
    play(game, 'term-campaign-ibicui', [choice]);
    expect(news(game, 'n82-voice-stop-')).toEqual([report]);
  });

  it.each(['referred', 'evidence_requested'])('does not leak the internal voucher update (%s)', centre_audit_referral => {
    for (const centre_audit_reply of ['published', 'internal']) {
      const game = fixture(6, 2, { centre_audit_referral, centre_audit_reply });
      const result = centre_audit_referral === 'referred' ? 'notice' : 'copy';
      expect(news(game, 'nx-voice-audit-')).toEqual(centre_audit_reply === 'published' ? [result] : []);
    }
  });

  it.each(['answered', 'policed', 'speech', 'passed'])('one account of the rally for %s', nf_rally_response => {
    const game = fixture(5, 1, { crisis_nf_mobilization: true, nf_rally_response });
    expect(news(game, 'nx-clarion-rally')).toEqual([nf_rally_response === 'passed' ? '' : '-' + nf_rally_response]);
    expect(news(game, 'nx-clarion-rally')).toEqual([]);
  });

  it.each([[/national day of prayer/i, 'concession'], [/kitchens pay no municipal/i, 'kitchens']] as const)(
    'records the specific concession at the vigil despite a later agreement (%s)', (answer, expected) => {
      const game = fixture(5, 1, { crisis_faith_unrest: true });
      play(game, 'term-crisis-vigil', [/give them something/i, answer]);
      game.state.flags.faith_concession = 'curriculum';
      expect(news(game, 'nx-voice-vigil')).toEqual(['-' + expected]);
    });

  it('refusing a cabinet promise also removes the Capital bench fallback', () => {
    const game = fixture(8, 1, { cp_nomination_platform: true });
    play(game, 'term-nomination', [/capital party invitation/i, /file the capital party/i,
      /who would your party bring/i, /no chair is promised/i]);
    expect(game.state.flags).toMatchObject({ candidate: 'cp', 'ask.cp': 'none', 'ask.cp.fallback': 'none' });
  });

  it.each([3, 4])('the last interview accepts an operating notice for additional order %i', slot => {
    const game = fixture(8, 2, { retired: true, ['project' + slot + '_operating']: 4 });
    play(game, 'term-last-interview', [/verified operating notice/i]);
    expect(game.state.flags.interview_record).toBe('delivery');
  });

  it.each([true, false])('remembers who was at the vigil when the square was cleared (%s)', present => {
    const game = fixture(5, 1, present ? { holy_visit: 'pastoral' } : {});
    const lines = play(game, 'term-crisis-vigil', [/clear the esplanade/i], /parish van/i).heard;
    expect(!!game.state.flags.vigil_parish_van).toBe(present);
    expect(lines.length > 0).toBe(present);
  });

  it.each([3, 4])('the campaign can follow an extra operating order from review to handover (%i)', slot => {
    const flags = { ['project' + slot + '_operating']: 4, ['project' + slot + '_awarded']: 4 };
    const review = fixture(7, 1, flags);
    play(review, 'term-record-review', [/what we built/i]);
    expect(review.state.flags.record_focus).toBe('works');
    const campaign = fixture(8, 2, { ...flags, record_focus: 'works', candidate: 'pm' });
    expect(play(campaign, 'term-campaign', [], /operating notices for the works speech/).heard).toHaveLength(1);
    const end = fixture(8, 3, { ...flags, term_ending: 'handover' });
    expect(play(end, 'term-epilogue', [], /Planning has filed the opening notices/).heard).toHaveLength(1);
  });

  it('holding an announcement and explicitly backing Solano give different reports', () => {
    const held = { fff_endorsement_declined: true };
    expect(news(fixture(8, 2, held), 'n82-clarion-')).toEqual(['pastors-free']);
    expect(news(fixture(8, 2, { ...held, fff_endorses: 'solano' }), 'n82-clarion-')).toEqual(['pastors-solano']);
  });

  it('reports only a public endorsement at the OPP conference', () => {
    for (const livia_opp_endorsement of [true, false, undefined]) {
      expect(news(fixture(7, 3, livia_opp_endorsement === undefined ? {} : { livia_opp_endorsement }), 'n73-ledger-livia')).toHaveLength(livia_opp_endorsement ? 1 : 0);
    }
  });

  it.each(['raised', 'indexed', 'refused'])('prints the wage decision independently of the kitchen (%s)', minimum_wage => {
    for (const cv_price of ['signed', 'declined', 'warned']) {
      expect(news(fixture(7, 3, { cv_price, minimum_wage }), 'n73-voice-vanguard')).toEqual(['-' + minimum_wage]);
    }
  });

  it('a wage deal by phone gives Marco neither a kitchen signature nor a campaign appearance', () => {
    const game = fixture(8, 3, { term_ending: 'defeated', cv_price: 'signed', minimum_wage: 'indexed' });
    const last = play(game, 'term-epilogue', [], /./).heard.join(' ');
    expect(last).toContain('national wage floor is tied to output');
    expect(last).toContain('Marco Prestes voted');
    expect(last).not.toMatch(/Marco Prestes stood|sheet with your signature/);
  });

  it.each(Array.from({ length: 16 }, (_, n) => n))('counts all operating orders, including extra projects, mask %i', mask => {
    const game = fixture(7, 3);
    const slots = [1, 2, 3, 4].filter(slot => mask & (1 << (slot - 1)));
    for (const slot of slots) game.state.flags['project' + slot + '_operating'] = slot;
    expect(news(game, 'n73-ledger-built-')).toEqual([['none', 'one', 'two', 'three', 'four'][slots.length]]);
  });

  it.each(['full', 'returnees', 'reduced', ''])('reports the actual class arrangement at the hub (%s)', intake => {
    const game = fixture(7, 1, { project2_awarded: 2, project2_operating: 2, great_project2: 2, hub_intake: intake });
    expect(news(game, 'n71-canopy-hub')).toEqual([intake ? '-' + intake : '']);
  });

  it.each([
    ['waiting', true, 'answered'], ['waiting', false, 'waiting'], ['curated', false, 'selection'],
    ['opened', false, 'answered'], ['compact', false, 'answered'], ['sealed', false, 'waiting'],
  ] as const)('follows the records families actually have (%s, open %s)', (outcome, open, report) => {
    const game = fixture(7, 2, { files_outcome: outcome, archive_military_registers_open: open });
    expect(news(game, 'n72-voice-families-')).toEqual([report]);
  });
});

describe('Private conversations before the forum', () => {
  function workshop(reply: RegExp) {
    const mid = fixture(5, 3, { 'bond.lucas': 2 });
    play(mid, 'party-capital-chairs', [/what are they ordering/i, reply, /tie the treasury/i]);
    expect(mid.state.flags['rival.lucas.charge']).toBe('taxes');
    return fixture(8, 2, { ...mid.state.flags, candidate: 'cp', campaign_active: true });
  }

  it('can go straight to politics without either family story', () => {
    const mid = fixture(5, 3);
    expect(play(mid, 'party-capital-chairs', [/tie the treasury/i], /daughter/i).heard).toEqual([]);
    const g = fixture(8, 2, { ...mid.state.flags, candidate: 'pm' });
    const { heard, chosen } = play(g, 'term-forum', [/shake his hand/i], /daughter|workshop|my sister/i);
    expect(heard).toEqual([]);
    expect(chosen[0]).toMatch(/shake his hand/i);
  });

  it('lets Lucas disagree over lending without losing trust and admits what the twelve jobs missed', () => {
    const g = workshop(/public bank/i);
    const text = play(g, 'term-forum', [/tell them next time/i], /./).heard.join(' ');
    expect(text).toMatch(/twelve new jobs.*sold her half.*take her boy to school.*taking repairs.*tell them what you told me/i);
    expect(g.state.flags.lucas_breach).toBeFalsy();
  });

  it('distinguishes a personal attack, a later apology and embarrassing a running mate on air', () => {
    const angry = workshop(/even your own daughter/i);
    const cold = play(angry, 'term-forum', [/worth defending/i], /./).heard.join(' ');
    expect(cold).toMatch(/send it through the office/i);
    expect(cold).not.toMatch(/tell them what you told me/i);
    const repair = workshop(/even your own daughter/i);
    expect(play(repair, 'term-forum', [/was cruel/i], /two sundays/i).heard).toHaveLength(1);
    expect(repair.state.flags.lucas_breach).toBe(false);
    const exposed = workshop(/job for your daughter/i);
    expect(play(exposed, 'term-forum', [/ask on air/i], /./).heard.join(' ')).toMatch(/missed her.*holds up one finger/i);
    expect(exposed.state.flags.lucas_breach).toBe(true);
  });

  it('replaces routine epilogue lines and keeps the transfer official after a breach', () => {
    const flags = { candidate: 'pm', term_ending: 'defeated', election_winner: 'lucas', 'election.runner_up': 'lara',
      'bond.lucas': 3, 'bond.solano': 3, lucas_workshop: 'daughter', lucas_return: 'account', solano_uncle: true };
    for (const breach of [false, true]) {
      const g = fixture(8, 3, { ...flags, lucas_breach: breach, solano_breach: breach });
      const lines = play(g, 'term-epilogue', [/outstanding requests/i, /leave the folder/i], /./).heard.join(' ');
      expect(lines).not.toMatch(/still takes your calls|has done you a courtesy/i);
      if (breach) {
        expect(lines).toMatch(/secretary stays on the line.*unopened.*have the clerk stay/i);
        expect(lines).not.toMatch(/designed the whole line|calls once from the station/i);
      } else {
        expect(lines).toMatch(/designed the whole line.*calls once from the station/i);
      }
    }
  });

  it('reserves the station memory for discretion and honours a breach even with a high bond', () => {
    for (const keep of [true, false]) {
      const visit = fixture(7, 2, { files_outcome: 'opened', 'bond.solano': 3 });
      const memory = play(visit, 'term-families-close', [/go on thursday/i, keep ? /didn't see you/i : /say it in public/i], /pick out her steps/i);
      expect(memory.heard).toHaveLength(keep ? 1 : 0);
      const g = fixture(8, 2, { ...visit.state.flags, candidate: 'pm' });
      const result = play(g, 'term-forum', [/whose name/i, /tekoku stays/i], /./);
      expect(result.heard.join(' ')).toMatch(keep ? /minute to call my sister/i : /give our own answer/i);
      expect(g.state.flags.solano_breach).toBe(true);
      expect(g.state.flags.solano_restraint).toBeFalsy();
    }
  });
});

describe('Treasury warnings before and during a shortfall', () => {
  it('asks once even when new bills fell overdue this turn, without overriding an earlier instruction', () => {
    const g = fixture(5, 2);
    const id = 'fiscal-arrears-settlement';
    const offered = () => g.availableScenes().some(scene => scene.id === id);
    Object.assign(g.state.flags, { arrears: 82, arrears_last_turn: g.state.turnIndex, arrears_settlement: 'pay' });
    expect(offered()).toBe(false);
    delete g.state.flags.arrears_settlement;
    g.state.resources.FC = 0;
    expect(offered()).toBe(true);
    expect(play(g, id, [/use cleared cash/i], /standing order/i).heard).toHaveLength(1);
    expect(g.state.flags.arrears).toBe(82);
    expect(offered()).toBe(false);
  });

  it('distinguishes a forecast at current flows from a bill already missed', () => {
    for (const [id, turn, horizon, wording] of [
      ['p3-tax-reform', 2, 7, /payment dates on the back/i],
      ['institution-tax-notice', 3, 1, /one full round of bills/i],
    ] as const) {
      for (const [net, turns, arrears, expected] of [[-8, horizon, 0, 1], [-8, horizon + 1, 0, 0], [2, 0, 0, 0], [-8, 0, 5, 0]] as const) {
        const g = fixture(4, turn);
        Object.assign(g.state.flags, { tax_reformed: 2, fiscal_net_turn: net, fiscal_shortfall_in: turns, arrears });
        expect(play(g, id, [], wording).heard, id).toHaveLength(expected);
      }
    }
  });
});

describe('Atiaiaba practical placements', () => {
  it('a full first class still lacks trained applicants if the government only secured a partner', () => {
    const g = fixture(8, 3, { ...FACES[1], term_ending: 'defeated', election_winner: 'solano', candidate: 'pm',
      hub_intake: 'full', project2_operating: 2, 'initiative.higher_ed': false });
    const text = play(g, 'term-epilogue', [], /./).heard.join(' ');
    expect(text).toMatch(/shortage of trained students/i);
    expect(text).toMatch(/first class started on the day/i);
    expect(text).not.toMatch(/still needs a preparatory course and a partner/i);
  });

  it('attributes missing places to the current constraint and lets a prepared campus proceed', () => {
    const notes = /two empty spaces|leaves the other places open|column for the laboratory supervisor/i;
    for (const hub_missing of ['both', 'training', 'partner', 'none']) {
      const g = fixture(7, 1, { 'project.2': 'operating', hub_missing });
      const { heard } = play(g, 'term-hub-intake', [/start smaller/i], notes);
      expect(heard, hub_missing).toHaveLength(hub_missing === 'none' ? 0 : 1);
    }
  });
});
