/// <reference types="node" />
// Scene skeletons of chapter 6, "What comes due" (docs/story/arcs/_MERGED-PROPOSAL.md, draft 1 section 2 as overridden by
// draft 2 sections B, C, D and D3), with the engine pieces built for them: the one barracks meter, its warning and the
// coup; the Senate's delegation; the acting ministers; Celia's roll; the two ordinary crises of the chapter.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route, type Trace } from './harness';
import { randomWalk, type Walk } from './random-walk';
import { Game } from '../../src/game/game';
import { whipOptions } from '../../src/game/politics';
import { actingOffices, codexRole, withActingMinisters } from '../../src/game/acting';
import { CELIA_TUNING, celiaChance, celiaRisk } from '../../src/game/celia';
import { BRAIN_DRAIN_THRESHOLD, prepareChapterSixTurn } from '../../src/game/chapter-six';
import { crisisPressure, evaluateCrises } from '../../src/core/crisis';
import { createState } from '../../src/core/world';
import type { GameState } from '../../src/core/types';

type Flags = Record<string, string | number | boolean>;
const crisis = (id: string) => content.crises.find(c => c.id === id)!;
const sceneOf = (id: string) => content.scenes.find(s => s.id === id)!;
const stepsOf = (trace: Trace, scene: string) => trace.steps.filter(s => s.scene === scene);
const slotOf = (trace: Trace, scene: string) => stepsOf(trace, scene)[0]?.at;
const picksOf = (trace: Trace, scene: string) => stepsOf(trace, scene).flatMap(s => s.choices).join(' | ');

/** A fixture applied when the calendar reaches `slot` ("6.1"), after that turn was prepared. */
function at(slot: string, apply: (game: Game) => void): (game: Game) => void {
  return game => {
    const end = game.endTurn.bind(game);
    game.endTurn = () => {
      const result = end();
      if (!game.state.ended && `${game.state.chapter}.${game.state.turn}` === slot) apply(game);
      return result;
    };
  };
}
const all = (...setups: ((game: Game) => void)[]) => (game: Game) => { for (const s of setups) s(game); };
const opinion = (game: Game, actor: string, value: number) => { const a = game.state.actors[actor]!; a.loyalty = value; a.base.loyalty = value; };
/** A government that has lost the port, the Senate and both its benches: held from 5.3, so the count stands at each turn end. */
const failing = all(...['5.3', '6.1', '6.2', '6.3'].map(slot => at(slot, game => {
  Object.assign(game.state.flags, { strike_unresolved: true, crisis_impasse: true });
  opinion(game, 'opp', -3);
  opinion(game, 'pm', -1);
})));
const flagsAt = (slot: string, flags: Flags) => at(slot, game => Object.assign(game.state.flags, flags));
/** A crisis already fired when the turn opens (for scenes whose meter another chapter feeds). */
const firedAt = (slot: string, id: string) => at(slot, game => {
  game.state.crisis[id] = { meter: crisis(id).threshold + 1, fired: true, signalled: true, steps: [] };
  game.state.flags['crisis_' + id] = true;
});

/** A game standing at the start of a given turn, with no scene played: for playing one scene against chosen flags. */
function gameAt(chapter: number, turn: number, flags: Flags = {}): Game {
  const game = Game.newGame(content);
  game.state.chapter = chapter;
  game.state.turn = turn;
  game.state.turnIndex = (chapter - 1) * 3 + (turn - 1);
  game.state.resources.FC = 200;
  game.state.resources.PT = 6;
  game.state.resources.IPI = 6;
  Object.assign(game.state.flags, flags);
  return game;
}

interface Played { choices: string[]; speakers: string[]; lines: string[]; beats: string[] }
/** Plays one scene: the first offered option matching a pick is taken (picks are used in order), else the first option. */
function play(game: Game, id: string, picks: RegExp[] = []): Played {
  const runner = game.startScene(id);
  const left = [...picks];
  const out: Played = { choices: [], speakers: [], lines: [], beats: [] };
  for (let step = 0; step < 2000; step++) {
    const item = runner.next();
    if (item.type === 'prose') {
      if (item.prose.speaker) out.speakers.push(item.prose.speaker);
      out.lines.push(`${item.prose.speaker ?? ''}: ${item.prose.text}`);
    } else if (item.type === 'choices') {
      const options = item.options.filter(o => o.affordable && !o.locked);
      expect(options.length, `${id}: an option can be taken at ${runner.currentBeat}`).toBeGreaterThan(0);
      let chosen = undefined as (typeof options)[number] | undefined;
      for (let i = 0; i < left.length && !chosen; i++) {
        chosen = options.find(o => left[i]!.test(o.choice.label));
        if (chosen) left.splice(i, 1);
      }
      chosen ??= options[0]!;
      out.choices.push(chosen.choice.label);
      out.beats.push(runner.currentBeat ?? '');
      runner.choose(chosen.index);
    } else if (item.type === 'end') {
      expect(runner.warnings, id).toEqual([]);
      game.completeScene(id, item.nextScene);
      return out;
    }
  }
  throw new Error(`${id} did not finish`);
}
const offered = (game: Game, id: string) => game.availableScenes().some(s => s.id === id);
const labels = (game: Game, id: string, beat: string): string[] => {
  const runner = game.startScene(id);
  for (let step = 0; step < 2000; step++) {
    const item = runner.next();
    if (item.type === 'end') return [];
    if (item.type === 'choices') {
      const shown = item.options.filter(o => !o.locked).map(o => o.choice.label);
      if (runner.currentBeat === beat) return shown;
      runner.choose(item.options.find(o => o.affordable && !o.locked)!.index);
    }
  }
  return [];
};

// ---------------------------------------------------------------------------------------------------------------
// Random walks through chapter 6: every branch reaches an exit.

const SEEDS = Array.from({ length: 30 }, (_, i) => i);

/** Fixtures that open the gated faces of the chapter: each seed gets a different mix. */
function walkSetup(seed: number): (game: Game) => void {
  const setups: ((game: Game) => void)[] = [];
  const project = [2, 3, 4, 6, 1, 5][seed % 6]!;
  setups.push(at('6.1', game => {
    const f = game.state.flags;
    game.state.resources.FC = 300;
    f.great_project2 = project;
    delete f.project2_held;
    delete f.project2_awarded;
    if (project === 1) f.taua_second_scope = 'yard';
    if (seed % 2 === 0) { delete f.rail_route; delete f.contractor; }
    Object.assign(f, { strawberry_research: true, 'initiative.higher_ed': true, veldmoor_exchange: 'accepted', fff_negotiating_relationship: true });
    if (seed % 2 === 0) Object.assign(f, { 'bench_debt.any': true, 'bench_debt.opp': 'ministry', 'bench_debt.cp': 'deal', 'bench_debt.nf': 'deal', 'bench_debt_bill.cp': seed % 4 === 0 ? 'term_pec' : 'term_budget' });
    if (seed % 3 === 0) Object.assign(f, { nf_channel: 'open', jaguars_defunded: true });
    if (seed % 3 === 1) Object.assign(f, { nf_channel: 'tekoku', lucas_favour: true });
    if (seed % 3 !== 2) opinion(game, 'nf', 2);
    if (seed % 4 === 0) Object.assign(f, { anticorruption_formed: true, lara_benefit: 1, informants: 2, done_debt: true });
    if (seed % 4 === 1) Object.assign(f, { archive_military_registers_open: true, voss_resigned: true, jaguars_defunded: true });
    if (seed % 5 === 1) Object.assign(f, { arrears: 4 });
    if (seed % 5 === 2) Object.assign(f, { clean_ledger_rate: true, debt_bonds: true, debt_creditor: 'zharan' });
  }));
  if (seed % 3 === 0) setups.push(flagsAt('6.3', { celia_died: true }));
  if (seed % 5 === 0) setups.push(failing);
  if (seed % 4 === 2) setups.push(firedAt('6.1', 'tarev_border'));
  if (seed % 4 === 3) setups.push(firedAt('6.2', 'brain_drain'));
  // room for a late programme at Defense and Education, whatever the final case signed (the engine recomputes the
  // room at the signature, so the fixture is applied when that scene ends)
  if (seed % 2 === 1) setups.push(game => {
    const complete = game.completeScene.bind(game);
    game.completeScene = (id: string, next?: string) => {
      complete(id, next);
      if (id === 'term-final-allocation') Object.assign(game.state.flags, { 'mandate_open.defense': true, 'mandate_open.education': true, 'mandate_left.defense': 1, 'mandate_left.education': 1 });
    };
  });
  return all(...setups);
}

let walks: Walk[] | undefined;
// Chapters 1 to 5 are played by the route harness with its default answers (they are other files' subject); the random
// walk starts at 6.1, on a game that carries the seed's fixtures.
const allWalks = () => (walks ??= SEEDS.map(seed => randomWalk(seed, 6, undefined, runRoute({ until: 5.3, setup: walkSetup(seed) }).game)));

/** Scenes this pass wrote or changed, by the slot where they are first offered. */
const SKELETONS: Record<string, string[]> = {
  '6.1': ['term-final-forecast', 'term-files-reckoning', 'term-project-site-second', 'fiscal-payment-date', 'diplomacy-tarev-border', 'term-senate-warning'],
  '6.2': ['party-coalition-calendar', 'term-final-allocation', 'fiscal-bank-reply', 'term-mandate-defense-late', 'term-mandate-education-late', 'party-fff-baal', 'term-senate-delegation'],
  '6.3': ['term-barracks-warning', 'party-nf-terms', 'term-project-works-second', 'personal-marco-kitchen', 'personal-celia-farewell', 'personal-amanda-crossroads', 'diplomacy-strawberry-terms', 'term-arenza'],
};

describe('Chapter 6: every branch reaches an exit', () => {
  it('thirty random walks finish every scene they open, with no runner warning', () => {
    for (const walk of allWalks()) expect(walk.warnings).toEqual([]);
  });

  it('every skeleton scene of the chapter is reached by a walk', () => {
    const played = new Set(allWalks().flatMap(walk => [...walk.played]));
    for (const id of Object.values(SKELETONS).flat()) expect(played.has(id), id).toBe(true);
  });

  it('every turn of the chapter has a required scene on the ordinary route, and the turn can end without the optional ones', () => {
    const trace = runRoute({ until: 6.3, skip: [/^(party|fiscal|personal-marco|diplomacy|region|term-arenza|term-project-works|term-mandate|term-award)/] });
    expect(trace.warnings).toEqual([]);
    for (const [slot, required] of [['6.1', 'term-files-reckoning'], ['6.2', 'term-final-allocation'], ['6.3', 'personal-amanda-crossroads']] as const) {
      expect(slotOf(trace, required), required).toBe(slot);
    }
    expect(trace.game.state.chapter).toBe(7);
  });

  it('the chapter carries every scene of every turn it lists', () => {
    const six = content.chapters.find(c => c.id === 6)!;
    for (const turn of six.turns) for (const id of turn.scenes) expect(sceneOf(id), id).toBeDefined();
  });
});

// ---------------------------------------------------------------------------------------------------------------
// The barracks: one meter, a spoken warning, the coup as its own ending.

const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i] };
/** The president who earns it: the Guard disbanded, Rosa received in person, Defense cut, a weak government. */
const earned: Route = {
  strike: 'refuse', budget: { first: { defense: 'cut', health: 'cut', education: 'cut' } },
  picks: { ...stand, 'p1-defense-jaguars': [/disband them/i], 'p1-justice-briefing': [/receive her myself/i] },
};
const WARN_AT = 4.5;

describe('The barracks meter, the warning and the coup', () => {
  it('is one meter: the coup crisis carries every term and fires only after the warning', () => {
    const def = crisis('civilian_authority');
    expect(def.terminal).toBe(true);
    expect(def.threshold).toBe(6);
    expect(def.fireWhen).toMatch(/barracks_warned/);
    expect(def.terms.some(t => /command_assured/.test(t.expr) && t.weight === -1)).toBe(true);
    expect(WARN_AT).toBe(def.threshold * 0.75);
    for (const host of ['term-barracks-warning', 'term-mandate-defense-late']) {
      const text = JSON.stringify(sceneOf(host));
      expect(text, host).toContain('barracks_warned');
    }
  });

  it('an ordinary quiet government never reaches the warning step, let alone the coup', () => {
    for (const route of [{}, { deals: { term_budget: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' } } }] as Route[]) {
      let peak = 0;
      const trace = runRoute({ ...route, setup: game => {
        const end = game.endTurn.bind(game);
        game.endTurn = () => { const r = end(); peak = Math.max(peak, game.state.crisis.civilian_authority?.meter ?? 0); return r; };
      } });
      expect(peak).toBeGreaterThan(0);
      expect(peak).toBeLessThan(WARN_AT);
      const f = trace.game.state.flags;
      expect(f.barracks_warned).toBeUndefined();
      expect(f.crisis_civilian_authority).toBeUndefined();
      expect(trace.played).not.toContain('term-barracks-warning');
      expect(['reelected', 'defeated', 'handover']).toContain(f.term_ending);
    }
  });

  it('the lasting fall in the forces\' opinion (the anteroom, the Guard) is applied and does not by itself bring the warning', () => {
    const trace = runRoute({ until: 6.3, picks: { 'p1-defense-jaguars': [/disband them/i], 'p1-justice-briefing': [/receive her myself/i] } });
    const state = trace.game.state;
    expect(state.actors.armed_forces!.base.loyalty).toBe(-4);
    expect(state.crisis.civilian_authority!.meter).toBeGreaterThan(3);
    expect(state.crisis.civilian_authority!.meter).toBeLessThan(WARN_AT);
    expect(state.flags.barracks_warned).toBeUndefined();
  });

  it('a president who earns it is warned first, and the coup comes a turn later, never before 6.3', () => {
    // the meter stands over its threshold from chapter 5 and nothing fires until somebody has said it aloud
    const before = runRoute({ ...earned, until: 6.2 });
    expect(before.game.state.crisis.civilian_authority!.meter).toBeGreaterThanOrEqual(6);
    expect(before.game.state.flags.crisis_civilian_authority).toBeUndefined();
    expect(before.game.state.flags.barracks_warned).toBeUndefined();

    const trace = runRoute(earned);
    const f = trace.game.state.flags;
    expect(trace.warnings).toEqual([]);
    expect(slotOf(trace, 'term-barracks-warning')).toBe('6.3');
    expect(slotOf(trace, 'term-civilian-authority')).toBe('7.1');
    expect(f.barracks_warned).toBe(true);
    expect(f.term_ending).toBe('coup');
    expect(f.authority_survived).toBeUndefined();
    // its own ending: not the Senate's removal, and the route closes on the general epilogue
    expect(f.term_ending).not.toBe('removed');
    expect(trace.played[trace.played.length - 1]).toBe('term-epilogue');
    expect(trace.game.state.ended).toBe(true);
    // the coup's own scene carries the epilogue opening (the Senate installs Mertens) and the closing image
    const fallen = gameAt(7, 1, { barracks_warned: true, barracks_warned_turn: 0 });
    opinion(fallen, 'opp', 0); opinion(fallen, 'pm', 0);
    const coup = play(fallen, 'term-civilian-authority');
    expect(fallen.state.flags.term_ending).toBe('coup');
    expect(coup.lines.join('\n')).toMatch(/swear in the Vice President/);
    expect(coup.lines.join('\n')).toMatch(/closed its shutters/);
  });

  it('the coup scene is closed until the turn after the warning', () => {
    const game = gameAt(6, 3, { barracks_warned: true });
    game.state.crisis.civilian_authority = { meter: 7, fired: true, signalled: true, steps: [] };
    game.state.flags.barracks_warned_turn = game.state.turnIndex;
    expect(offered(game, 'term-civilian-authority')).toBe(false);
    game.state.turnIndex += 1;
    expect(offered(game, 'term-civilian-authority')).toBe(true);
  });

  it('the warning is given in the Defense minister\'s last sitting when the meter stands at its step at 6.2', () => {
    const game = gameAt(6, 2, { 'mandate_open.defense': true, midterm_budget_signed: true, jaguars_defunded: true });
    game.state.crisis.civilian_authority = { meter: 5, fired: false, signalled: true, steps: [] };
    // the ministers' late sittings belong to the green case (`follows`): on the map only once it has been read
    expect(offered(game, 'term-mandate-defense-late')).toBe(false);
    game.state.completedScenes.push('term-final-allocation');
    expect(offered(game, 'term-mandate-defense-late')).toBe(true);
    expect(offered(game, 'term-barracks-warning')).toBe(false);
    const sitting = play(game, 'term-mandate-defense-late', [/none of the three/i]);
    expect(sitting.speakers).toContain('Ernesto Cazal');
    expect(sitting.choices.length).toBeGreaterThan(1);
    expect(game.state.flags.barracks_warned).toBe(true);
    expect(game.state.flags.barracks_warned_turn).toBe(game.state.turnIndex);
    expect(game.state.flags.barracks_answer).toBe('refused');
    // the concession costs the same 6.0 in either host, and is hidden when the Treasury cannot pay it
    const paying = gameAt(6, 2, { 'mandate_open.defense': true, midterm_budget_signed: true });
    paying.state.crisis.civilian_authority = { meter: 5, fired: false, signalled: true, steps: [] };
    play(paying, 'term-mandate-defense-late', [/you will have all three/i, /keep the current instructions/i]);
    expect(paying.state.flags.barracks_answer).toBe('conceded');
    expect(paying.state.resources.FC).toBe(194);
    const broke = gameAt(6, 2, { 'mandate_open.defense': true, midterm_budget_signed: true });
    broke.state.crisis.civilian_authority = { meter: 5, fired: false, signalled: true, steps: [] };
    broke.state.resources.FC = 2;
    expect(labels(broke, 'term-mandate-defense-late', 'barracks').join()).not.toMatch(/all three/i);
    const standalone = gameAt(6, 3, {});
    standalone.state.crisis.civilian_authority = { meter: 5, fired: false, signalled: true, steps: [] };
    expect(offered(standalone, 'term-barracks-warning')).toBe(true);
    play(standalone, 'term-barracks-warning', [/you will have all three/i]);
    expect(standalone.state.resources.FC).toBe(194);
    // the warning was spoken: the standalone scene never appears, and the sitting is ordinary when the meter is low
    game.state.turn = 3;
    expect(offered(game, 'term-barracks-warning')).toBe(false);
    const quiet = gameAt(6, 2, { 'mandate_open.defense': true, midterm_budget_signed: true });
    expect(play(quiet, 'term-mandate-defense-late').speakers).not.toContain('Ernesto Cazal');
    expect(quiet.state.flags.barracks_warned).toBeUndefined();
  });

  it('an answer to Cazal moves the meter: conceding or retiring him averts the coup, refusing brings it', () => {
    const conceded = runRoute({ ...earned, picks: { ...earned.picks, 'term-barracks-warning': [/you will have all three/i] } });
    expect(conceded.game.state.flags.barracks_answer).toBe('conceded');
    expect(conceded.game.state.flags.files_guarantee).toBe(true);
    expect(conceded.game.state.flags.term_ending).not.toBe('coup');
    expect(conceded.played).not.toContain('term-civilian-authority');

    const retired = runRoute({ ...earned, picks: { ...earned.picks, 'term-barracks-warning': [/you retire at the end of the month/i] } });
    expect(retired.game.state.flags.cazal_retired).toBe(true);
    expect(retired.game.state.flags.term_ending).not.toBe('coup');

    const refused = runRoute({ ...earned, picks: { ...earned.picks, 'term-barracks-warning': [/none of the three/i] } });
    expect(refused.game.state.flags.term_ending).toBe('coup');
  });

  it('a survived coup writes authority_survived and returns to the calendar', () => {
    // the same president, with the OPP standing by her and a government the street still approves of
    const trace = runRoute({ ...earned, setup: at('7.1', game => {
      opinion(game, 'opp', 4);
      for (const region of Object.values(game.state.regions)) { region.approval = 60; region.base.approval = 60; }
    }) });
    const f = trace.game.state.flags;
    expect(trace.played).toContain('term-civilian-authority');
    expect(f.authority_survived).toBe(true);
    expect(f.term_ending).not.toBe('coup');
    expect(trace.played).toContain('term-election');
    expect(trace.game.state.actors.armed_forces!.base.capacity).toBe(55);
    // one crisis, once: it does not come back
    expect(stepsOf(trace, 'term-civilian-authority')).toHaveLength(1);
  });

  it('counts three of six for survival', () => {
    const survived = (flags: Flags, tune: (game: Game) => void = () => {}) => {
      const game = gameAt(7, 1, { barracks_warned: true, barracks_warned_turn: 0, ...flags });
      opinion(game, 'opp', 0); opinion(game, 'pm', 0); opinion(game, 'voss', 0);
      for (const region of Object.values(game.state.regions)) region.approval = 30;
      tune(game);
      play(game, 'term-civilian-authority');
      return game.state.flags.authority_survived === true ? 'survived' : game.state.flags.term_ending;
    };
    expect(survived({})).toBe('coup');
    expect(survived({ cazal_retired: true })).toBe('coup');
    expect(survived({ cazal_retired: true }, game => opinion(game, 'pm', 4))).toBe('survived');
    expect(survived({}, game => { opinion(game, 'pm', 4); opinion(game, 'voss', 2); })).toBe('survived');
    expect(survived({ voss_resigned: true }, game => { opinion(game, 'pm', 4); opinion(game, 'voss', 2); })).toBe('coup');
  });
});

// ---------------------------------------------------------------------------------------------------------------
// The Senate's delegation (legitimacy).

describe('The Senate\'s delegation', () => {

  it('is earned by at least three failures, never by one or two', () => {
    const def = crisis('legitimacy');
    expect(def.terminal).toBe(true);
    const weights = def.terms.map(t => t.weight ?? 1).sort((a, b) => b - a);
    expect(weights[0]! + weights[1]!).toBeLessThan(def.threshold);
    const state: GameState = createState(content.world);
    state.flags.budget_outcome = 'reduced';
    state.flags.strike_unresolved = true;
    expect(crisisPressure(state, def)).toBeLessThan(def.threshold);
  });

  it('Mertens warns her alone, the delegation comes the turn after, and refusing continues the term', () => {
    const trace = runRoute({ setup: failing, until: 7.1 });
    expect(trace.warnings).toEqual([]);
    expect(slotOf(trace, 'term-senate-warning')).toBe('6.1');
    expect(slotOf(trace, 'term-senate-delegation')).toBe('6.2');
    const f = trace.game.state.flags;
    expect(typeof f.legitimacy_warned_turn).toBe('number');
    expect(f.delegation_answer).toBe('refused');
    expect(f.term_ending).toBeUndefined();
    expect(trace.game.state.actors.nf!.base.capacity).toBeGreaterThanOrEqual(54);
    expect(trace.game.state.chapter).toBe(7);
  });

  it('signing ends the term as a resignation with its own reason', () => {
    const trace = runRoute({ setup: failing, picks: { 'term-senate-delegation': [/sign the resignation/i] } });
    const f = trace.game.state.flags;
    expect(f.term_ending).toBe('resigned');
    expect(f.resignation_reason).toBe('delegation');
    expect(f.ending_free_to_travel).toBe(true);
    expect(trace.game.state.ended).toBe(true);
    expect(trace.played).not.toContain('term-final-allocation');
  });

  it('a programme the coalition can sign is paid for and keeps her in office', () => {
    const trace = runRoute({ setup: all(failing, at('6.2', game => { game.state.resources.FC = 50; game.state.resources.IPI = 4; })), until: 6.2, picks: { 'term-senate-delegation': [/programme they can sign/i] } });
    expect(trace.game.state.flags.delegation_answer).toBe('programme');
    expect(trace.game.state.flags.term_ending).toBeUndefined();
  });

  it('does not come for a government that is not failing', () => {
    const trace = runRoute({});
    expect(trace.played).not.toContain('term-senate-warning');
    expect(trace.played).not.toContain('term-senate-delegation');
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Crisis rules of section B on these turns.

/** A bare state in which the port strike of chapter 3 has already had its turn, so only this chapter's meters are tested. */
function bare(): GameState {
  const state = createState(content.world);
  state.crisis.strikes = { meter: 0, fired: true, signalled: true, steps: [] };
  return state;
}

describe('Crisis rules on the turns of chapter 6', () => {
  const overDrain: Flags = { 'budget.education': 'cut' };

  it('no ordinary crisis fires at the 6.1 turn end; it fires at the next one', () => {
    const state = bare();
    Object.assign(state.flags, overDrain);
    state.chapter = 6; state.turn = 1; state.turnIndex = 15;
    expect(crisisPressure(state, crisis('brain_drain'))).toBeGreaterThanOrEqual(BRAIN_DRAIN_THRESHOLD);
    expect(evaluateCrises(state, content.crises)).not.toContain('brain_drain');
    state.turn = 2; state.turnIndex = 16;
    expect(evaluateCrises(state, content.crises)).toContain('brain_drain');
  });

  it('a terminal crisis goes first and the ordinary one waits, unfired', () => {
    const state = bare();
    Object.assign(state.flags, overDrain, { strike_unresolved: true, crisis_impasse: true, budget_outcome: 'reduced', legitimacy_warned: true, legitimacy_warned_turn: 15 });
    state.actors.opp!.loyalty = -3;
    state.chapter = 6; state.turn = 2; state.turnIndex = 16;
    expect(evaluateCrises(state, content.crises)).toEqual(['legitimacy']);
    expect(state.flags.crisis_brain_drain).toBeUndefined();
    expect(state.crisis.brain_drain!.fired).toBe(false);
  });

  it('a warned coup may fire at the 6.2 turn end even though it is a quiet one for ordinary crises, and an unwarned one may not', () => {
    const state = bare();
    Object.assign(state.flags, { archive_military_registers_open: true, voss_resigned: true, jaguars_defunded: true, 'budget.defense': 'cut' });
    state.chapter = 6; state.turn = 2; state.turnIndex = 16;
    expect(evaluateCrises(state, content.crises)).toEqual([]);
    expect(state.crisis.civilian_authority!.meter).toBeGreaterThanOrEqual(6);
    state.flags.barracks_warned = true;
    expect(evaluateCrises(state, content.crises)).toEqual(['civilian_authority']);
  });

  it('neither warned ending fires at the 7.3 turn end: no terminal chain starts in chapter 8', () => {
    const state = bare();
    Object.assign(state.flags, { archive_military_registers_open: true, voss_resigned: true, jaguars_defunded: true, 'budget.defense': 'cut', barracks_warned: true,
      strike_unresolved: true, crisis_impasse: true, budget_outcome: 'reduced', legitimacy_warned: true });
    state.chapter = 7; state.turn = 3; state.turnIndex = 20;
    expect(evaluateCrises(state, content.crises)).toEqual([]);
    state.turn = 2;
    expect(evaluateCrises(state, content.crises)).toHaveLength(1);
    for (const id of ['term-barracks-warning', 'term-senate-warning']) {
      const late = gameAt(7, 3, {});
      late.state.crisis.civilian_authority = { meter: 7, fired: false, signalled: true, steps: [] };
      late.state.crisis.legitimacy = { meter: 1, fired: false, signalled: true, steps: [] };
      expect(offered(late, id), id).toBe(false);
      late.state.turn = 2;
      expect(offered(late, id), id).toBe(true);
    }
  });

  it('the Tarev closure does not fire in the turn the stance was written, and an open cartel war brings it as its second beat', () => {
    const def = crisis('tarev_border');
    const state = bare();
    state.chapter = 6; state.turn = 2; state.turnIndex = 16;
    const quiet = crisisPressure(state, def);
    expect(quiet).toBeLessThan(def.threshold);
    // pressing Tarev, as the scene writes it: its readiness to act and the relation move with the stance
    state.flags.tarev_stance = 'pressure';
    state.countries.tarev!.aggressiveness += 2;
    state.countries.tarev!.relation -= 2;
    state.flags.tarev_stance_known = false;
    expect(evaluateCrises(state, content.crises)).toEqual([]);
    prepareChapterSixTurn(state);
    expect(state.flags.tarev_stance_known).toBe(true);
    expect(crisisPressure(state, def)).toBeGreaterThanOrEqual(def.threshold);
    // warned first: the crossings note is printed at one turn end and the closure comes at the next
    expect(evaluateCrises(state, content.crises)).toEqual([]);
    expect(state.popupQueue).toContain('sig-tarev-crossings');
    state.turnIndex++;
    expect(evaluateCrises(state, content.crises)).toEqual(['tarev_border']);
    // the war's second beat (cartels dossier, review round 2): an open war fills the meter by itself, a war that is over does not
    const war = bare();
    war.chapter = 6; war.turn = 2; war.turnIndex = 16;
    Object.assign(war.flags, { crisis_cartel_war: true, cartel_war: true, cartel_war_response: 'army' });
    expect(crisisPressure(war, def) - quiet).toBeCloseTo(3);
    war.flags.cartel_war = 'won';
    expect(crisisPressure(war, def)).toBeCloseTo(quiet);
    const joint = bare();
    Object.assign(joint.flags, { tarev_stance: 'joint', tarev_stance_known: true });
    expect(crisisPressure(joint, def)).toBeLessThan(quiet);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// 6.1

describe('6.1: the files come due', () => {
  const outcome = (pick: RegExp, flags: Flags = {}, tune: (game: Game) => void = () => {}) => {
    const game = gameAt(6, 1, flags);
    tune(game);
    const played = play(game, 'term-files-reckoning', [/heard enough/i, pick]);
    return { game, played, f: game.state.flags };
  };

  it('is required, plays on every route, and the default is to say nothing', () => {
    const trace = runRoute({ until: 6.1 });
    expect(slotOf(trace, 'term-files-reckoning')).toBe('6.1');
    expect(trace.game.state.flags.files_outcome).toBe('waiting');
    expect(sceneOf('term-files-reckoning').meta.required).toBe(true);
  });

  it('writes one outcome for the families on every answer', () => {
    expect(outcome(/say nothing this week/i).f.files_outcome).toBe('waiting');
    expect(outcome(/registers are sealed/i).f.files_outcome).toBe('sealed');
    const compact = outcome(/truth without trials/i, {}, game => opinion(game, 'voss', 2));
    expect(compact.f.files_outcome).toBe('compact');
    const opened = outcome(/open the cleared registers now/i);
    expect(opened.f.files_outcome).toBe('opened');
    expect(opened.game.state.actors.armed_forces!.base.loyalty).toBe(-4);
    // Rosa answers each of them
    for (const run of [compact, opened]) expect(run.played.speakers).toContain('Rosa Delmar');
  });

  it('opening the registers takes the existing road: they open next turn and Voss leaves with them', () => {
    const trace = runRoute({ until: 6.2, picks: { 'term-files-reckoning': [/heard enough/i, /open the cleared registers now/i] } });
    const f = trace.game.state.flags;
    expect(f.archive_military_registers_open).toBe(true);
    expect(f.voss_resigned).toBe(true);
    expect(trace.game.state.crisis.civilian_authority!.meter).toBeGreaterThanOrEqual(WARN_AT);
  });

  it('the curated release exists only here and only for a president who kept Kesht\'s informants and his loyalty', () => {
    const closed = gameAt(6, 1, {});
    expect(labels(closed, 'term-files-reckoning', 'decision').join()).not.toMatch(/prepare the release/i);
    const curated = outcome(/prepare the release/i, { informants: 2 }, game => opinion(game, 'kesht', 3));
    expect(curated.f.files_outcome).toBe('curated');
    expect(curated.f.curated_release).toBe(true);
    expect(curated.f.corruption).toBe(1);
    const writers = content.scenes.filter(s => JSON.stringify(s).includes('"value":"curated"') && s.id !== 'term-files-reckoning').map(s => s.id);
    expect(writers).toEqual([]);
  });

  it('on the backlash opening the acting minister sits in Voss\'s chair and Cazal can be summoned', () => {
    const run = outcome(/general cazal can come/i, { archive_military_registers_open: true, voss_resigned: true });
    expect(run.played.speakers).toContain('Acting Defense Minister');
    expect(run.played.speakers).not.toContain('Aldric Voss');
    expect(run.f.files_outcome).toBe('opened');
    expect(run.f.barracks_answer).toBe('summoned');
    expect(run.f.archive_military_release_due).toBeUndefined();
  });

  it('offers no leak investigation after publication and keeps the reading room open during silence', () => {
    const early = { archive_military_registers_open: true, voss_resigned: true };
    const options = labels(gameAt(6, 1, early), 'term-files-reckoning', 'decision');
    expect(options).toHaveLength(2);
    expect(options.join(' ')).not.toMatch(/sealed|find out who|prepare the release/i);
    const waiting = outcome(/say nothing/i, early);
    expect(waiting.f.archive_military_registers_open).toBe(true);
    expect(waiting.played.lines.join(' ')).not.toMatch(/next six pages|who gave the ledger/i);
  });

  it.each([
    [false, /say nothing/i, 'waiting'],
    [false, /registers are sealed/i, 'sealed'],
    [false, /open the cleared registers now/i, 'opened'],
    [true, /say nothing/i, 'silence'],
    [true, /general cazal can come/i, 'defended'],
  ] as const)('reports the actual archive decision (early access %s, choice %s)', (early, choice, report) => {
    const { game } = outcome(choice, { archive_military_registers_open: early, voss_resigned: early });
    const reports = game.collectEdition().papers.flatMap(p => p.items).map(i => i.id).filter(id => id.startsWith('n61-voice-files-'));
    expect(reports).toEqual(['n61-voice-files-' + report]);
  });

  it('identifies the accountant receipt without inventing a payment or favours for votes', () => {
    const run = outcome(/say nothing/i, { anticorruption_formed: true, accountant_review: 'receipt' });
    expect(run.played.beats).toContain('own-file');
    expect(run.played.lines.join(' ')).toMatch(/two payment references/i);
    expect(run.played.lines.join(' ')).not.toMatch(/favours paid for votes/i);
  });

  it.each([
    ['regular', false, true],
    ['high', false, true],
    ['low', true, false],
    ['cut', false, false],
  ] as const)('checks the education promise against the allocation (%s), independent of school initiatives', (tier, basic, kept) => {
    const game = gameAt(7, 1, { ca_terms: 'education', 'budget.education': tier, 'initiative.basic_education': basic });
    const review = play(game, 'term-record-review', [/call roan telves/i, /the audit office is yours/i]);
    const answer = review.lines.filter(line => line.startsWith('Roan Telves:')).join(' ');
    expect(answer).toMatch(kept ? /meets the increase/i : /falls short of the increase/i);
  });

  it.each([
    ['receipt', /receipt with the name/i],
    ['capacity', /clerk used that list/i],
    ['current', /existing form/i],
  ] as const)('carries the cabinet instruction to the accountant (%s)', (action, cue) => {
    const game = gameAt(4, 3, { justice_referral_action: action, salgado_resigned: true });
    const report = play(game, 'institution-accountant', [/acknowledge receipt/i]);
    expect(report.speakers).toContain('Acting Justice Minister');
    expect(report.lines.join(' ')).toMatch(cue);
    expect(game.state.flags.accountant_review).toBe('receipt');
  });

  it('Salgado stays behind only when her department has a file on the presidency, and can resign only there', () => {
    const none = outcome(/say nothing/i, {});
    expect(none.played.beats).not.toContain('own-file');
    const eligible: Flags = { anticorruption_formed: true, lara_benefit: 1 };
    const cooperate = outcome(/say nothing/i, eligible);
    expect(cooperate.played.beats).toContain('own-file');
    expect(cooperate.f.own_file).toBe('cooperate');
    expect(cooperate.f.salgado_resigned).toBeUndefined();
    const wait = play(gameAt(6, 1, eligible), 'term-files-reckoning', [/heard enough/i, /say nothing/i, /wait until after the election/i]);
    expect(wait.choices.join()).toMatch(/wait until after the election/i);
    const folded = gameAt(6, 1, { ...eligible, 'initiative.anticorruption': true });
    play(folded, 'term-files-reckoning', [/heard enough/i, /say nothing/i, /fold the department/i]);
    expect(folded.state.flags.salgado_resigned).toBe(true);
    expect(folded.state.flags.own_file).toBe('suppressed');
    expect(folded.state.flags['initiative.anticorruption']).toBe(false);
    // the acting minister never inherits the conversation
    const gone = outcome(/say nothing/i, { ...eligible, salgado_resigned: true });
    expect(gone.played.beats).not.toContain('own-file');
    expect(gone.played.speakers).toContain('Acting Justice Minister');
    // and no other scene of the term writes her resignation (the Avros crisis of chapter 3 is the older, separate road)
    const writers = readdirSync('content/scenes/term').filter(file => /\[flag: salgado_resigned = true\]/.test(readFileSync(join('content/scenes/term', file), 'utf8')));
    expect(writers).toEqual(['term-files-reckoning.md']);
  });
});

describe('6.1: the second site, the payment date, the crossings', () => {
  it('the site visit is one stop before the award, with one branch per project', () => {
    const hub = gameAt(6, 1, { great_project: 1, project1_awarded: 1, great_project2: 2, strawberry_research: true });
    expect(game6Forced(hub)).toBe('term-final-forecast');
    play(hub, 'term-final-forecast');
    expect(game6Forced(hub)).toBe('term-project-site-second');
    const visit = play(hub, 'term-project-site-second', [/strawberry runs the laboratories/i, /reserve a share/i]);
    expect(hub.state.flags.hub_partner).toBe('strawberry');
    expect(hub.state.flags.hub_ore_share).toBe('reserved');
    expect(visit.speakers).toContain('Martin Works');
    expect(offered(hub, 'term-award-2-2')).toBe(true);
    // the visit comes back at the signature, in Marne's mouth
    expect(play(hub, 'term-award-2-2', [/reserve the capital/i]).lines.join('\n')).toMatch(/Strawberry's engineers have the laboratory keys/);

    const plain = gameAt(6, 1, { great_project2: 2 });
    play(plain, 'term-project-site-second');
    expect(plain.state.flags.hub_partner).toBe('university');
    expect(plain.state.flags.hub_ore_share).toBeUndefined();

    const water = gameAt(6, 1, { great_project2: 3 });
    play(water, 'term-project-site-second', [/estates hold them/i]);
    expect(water.state.flags.water_keys).toBe('estates');
    expect(water.state.flags.corruption).toBe(1);
    expect(play(water, 'term-award-2-3', [/reserve the capital/i]).lines.join('\n')).toMatch(/in the estates' keeping/);

    const rail = gameAt(6, 1, { great_project2: 4 });
    play(rail, 'term-project-site-second', [/tapira's alternative/i]);
    expect(rail.state.flags.rail_route).toBe(2);
    const railSettled = gameAt(6, 1, { great_project2: 4, rail_route: 1 });
    expect(play(railSettled, 'term-project-site-second').choices).toEqual([]);

    const sanitation = gameAt(6, 1, { great_project2: 6 });
    play(sanitation, 'term-project-site-second', [/cancel and tender/i]);
    expect(sanitation.state.flags.contractor).toBe(3);

    // the mine and the river have their own site scenes; a held or awarded project needs no visit
    for (const flags of [{ great_project2: 1 }, { great_project2: 5 }, { great_project2: 3, project2_held: true }, { great_project2: 3, project2_awarded: 3 }] as Flags[]) {
      expect(offered(gameAt(6, 1, flags), 'term-project-site-second')).toBe(false);
    }
  });

  it('keeps the appointed campus host, with a separate ore question only for committed works', () => {
    for (const partner of ['university', 'strawberry', 'veldmoor']) {
      const held = gameAt(6, 1, { hub_partner: partner, great_project2: 2, great_project: 1, project1_held: true, 'project.1': 'held' });
      expect(play(held, 'term-project-site-second').choices).toEqual([]);
      expect(held.state.flags.hub_partner).toBe(partner);
      expect(held.state.flags.hub_ore_share).toBeUndefined();
      const signed = gameAt(6, 1, { hub_partner: partner, great_project2: 2, project1_awarded: 1 });
      expect(play(signed, 'term-project-site-second', [/reserve a share/i]).choices).toHaveLength(1);
      expect(signed.state.flags.hub_partner).toBe(partner);
      expect(signed.state.flags.hub_ore_share).toBe('reserved');
    }
  });

  it('asks about Corvel even when the first job had its own railway contractor', () => {
    const game = gameAt(6, 1, { great_project: 4, contractor: 1, great_project2: 6 });
    play(game, 'term-project-site-second', [/renegotiate annex nine/i]);
    expect(game.state.flags.contractor).toBe(2);
    const repeated = gameAt(6, 1, { great_project: 6, contractor: 1, great_project2: 6, project1_held: true });
    expect(play(repeated, 'term-project-site-second').choices).toEqual([]);
  });

  it('the payment date reads the second debt decision and offers none of it again', () => {
    const base: Flags = { seen_term_debt: true };
    const done = (flags: Flags) => { const game = gameAt(6, 1, { ...base, ...flags }); game.state.completedScenes.push('term-debt'); return game; };
    const bonds = play(done({ debt_bonds: true }), 'fiscal-payment-date');
    expect(bonds.lines.join('\n')).toMatch(/bonds we sold at home/);
    expect(JSON.stringify(sceneOf('fiscal-payment-date').beats.flatMap(b => b.steps).filter(s => s.type === 'choices'))).not.toMatch(/debt_bonds/);
    const zharan = done({ debt_creditor: 'zharan' });
    expect(labels(zharan, 'fiscal-payment-date', 'opening').join()).not.toMatch(/ask the fund/i);
    expect(play(zharan, 'fiscal-payment-date').lines.join('\n')).toMatch(/Sadrah's bank/);
    expect(labels(done({}), 'fiscal-payment-date', 'opening').join()).toMatch(/ask the fund/i);
    expect(labels(done({ debt_repudiated: 'odious' }), 'fiscal-payment-date', 'opening').join()).not.toMatch(/ask the fund/i);
    expect(offered(done({ debt_default: true }), 'fiscal-payment-date')).toBe(false);
    // Fontes says the principal comes out of the final case
    expect(play(done({}), 'fiscal-payment-date').lines.join('\n')).toMatch(/pay down the principal, we'll have less room to increase the departments' budgets/);
  });

  it('the Tarev closure plays alone with three ways out', () => {
    const fired = (flags: Flags) => {
      const game = gameAt(6, 3, flags);
      game.state.crisis.tarev_border = { meter: 6, fired: true, signalled: true, steps: [] };
      return game;
    };
    const held = fired({});
    expect(offered(held, 'diplomacy-tarev-border')).toBe(true);
    expect(labels(held, 'diplomacy-tarev-border', 'opening').join()).not.toMatch(/arenza and vassel/i);
    play(held, 'diplomacy-tarev-border');
    expect(held.state.flags.tarev_outcome).toBe('held');
    const regional = fired({ arenza_terms: 'signed' });
    play(regional, 'diplomacy-tarev-border', [/arenza and vassel/i]);
    expect(regional.state.flags.tarev_outcome).toBe('regional');
    const zharan = fired({ voss_resigned: true });
    expect(play(zharan, 'diplomacy-tarev-border', [/good offices/i]).speakers).toContain('Acting Defense Minister');
    expect(zharan.state.flags.tarev_outcome).toBe('zharan');
    // during a war the same scene is the war's second beat, and the minister who carries the response reports
    const war = fired({ crisis_cartel_war: true, cartel_war: true, cartel_war_response: 'army' });
    expect(offered(war, 'diplomacy-tarev-border')).toBe(true);
    expect(play(war, 'diplomacy-tarev-border').lines.join(' ')).toMatch(/two battalions/i);
  });
});

function game6Forced(game: Game): string | undefined {
  return game.forcedScene()?.id;
}

// ---------------------------------------------------------------------------------------------------------------
// 6.2

describe('6.2: the coalition calendar', () => {
  const owed: Flags = { 'bench_debt.any': true, 'bench_debt.opp': 'ministry', 'bench_debt.cp': 'deal', 'bench_debt_bill.cp': 'term_pec', 'constitution.finance': 'retention' };

  it('is required and ordered before the final allocation when something is owed', () => {
    const game = gameAt(6, 2, owed);
    expect(game.forcedScene()?.id).toBe('party-coalition-calendar');
    expect(game.isRequired(sceneOf('party-coalition-calendar'))).toBe(true);
    const trace = runRoute({ deals: { term_budget: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' } }, until: 6.2 });
    const order = trace.steps.filter(s => s.at === '6.2').map(s => s.scene);
    expect(order.indexOf('party-coalition-calendar')).toBeGreaterThanOrEqual(0);
    expect(order.indexOf('party-coalition-calendar')).toBeLessThan(order.indexOf('term-final-allocation'));
    expect(trace.game.state.flags.bench_debts).toBe('renegotiated');
  });

  it('settles every debt as honoured, renegotiated or broken, the OPP\'s ministry included', () => {
    const honoured = gameAt(6, 2, owed);
    const cash = honoured.state.resources.FC;
    const sitting = play(honoured, 'party-coalition-calendar', [/pay it\. all of it/i]);
    expect(sitting.speakers).toEqual(expect.arrayContaining(['Caio Mertens', 'Odel Harvan', 'Livia Harvan']));
    expect(sitting.lines.join('\n')).toMatch(/a ministry for my party, you said we'd settle it later/);
    expect(honoured.state.flags.bench_debts).toBe('honoured');
    expect(honoured.state.flags.opp_ministry_honoured).toBe(true);
    // the price follows the heaviest debt: the ministry, promised and not paid for at the vote, is collected here
    expect(honoured.state.resources.FC).toBe(cash - 16);
    expect(sitting.lines.join('\n')).toMatch(/farm districts got the right to keep more of their revenue/);
    const deals = gameAt(6, 2, { 'bench_debt.any': true, 'bench_debt.ca': 'deal' });
    const dealsCash = deals.state.resources.FC;
    play(deals, 'party-coalition-calendar', [/pay it\. all of it/i]);
    expect(deals.state.resources.FC).toBe(dealsCash - 6);
    // an honoured debt is on the first page of the final case
    expect(play(honoured, 'term-final-allocation', [/keep the balance in reserve/i]).lines.join('\n')).toMatch(/benches' list is on the first page\. It is paid/);

    const quiet = gameAt(6, 2, owed);
    play(quiet, 'party-coalition-calendar', [/through the district offices/i]);
    expect(quiet.state.flags.bench_debts).toBe('honoured');
    expect(quiet.state.flags.corruption).toBe(1);
    expect(quiet.state.resources.FC).toBe(cash - 8);

    const broken = gameAt(6, 2, owed);
    const before = broken.state.actors.opp!.loyalty;
    play(broken, 'party-coalition-calendar', [/the votes were cast/i]);
    expect(broken.state.flags.bench_debts).toBe('broken');
    expect(broken.state.actors.opp!.loyalty).toBe(before - 4);
    // after `broken` the OPP no longer accepts "a ministry, later"
    const pec = content.bills.find(b => b.id === 'term_pec')!;
    expect(whipOptions(pec, 'opp', honoured.state).map(o => o.id)).toContain('high');
    expect(whipOptions(pec, 'opp', broken.state).map(o => o.id)).not.toContain('high');
  });

  it('a list nobody answered is a broken promise by the record review', () => {
    const state: GameState = createState(content.world);
    state.flags['bench_debt.any'] = true;
    state.chapter = 6; state.turn = 3;
    prepareChapterSixTurn(state);
    expect(state.flags.bench_debts).toBeUndefined();
    state.chapter = 7; state.turn = 1;
    prepareChapterSixTurn(state);
    expect(state.flags.bench_debts).toBe('broken');
  });

  it('when nothing is owed a minister asks to go, once, and later scenes have an acting minister', () => {
    const kept = gameAt(6, 2, {});
    const sitting = play(kept, 'party-coalition-calendar');
    expect(sitting.speakers).toContain('Owin Dara');
    expect(sitting.speakers).not.toContain('Odel Harvan');
    expect(kept.state.flags.cabinet_departure).toBe('kept');
    expect(kept.state.flags.bench_debts).toBeUndefined();

    const released = gameAt(6, 2, { 'initiative.transfers': true });
    play(released, 'party-coalition-calendar', [/your deputy takes the ministry/i]);
    expect(released.state.flags.cabinet_departure).toBe('released');
    expect(released.state.flags.dara_resigned).toBe(true);
    const later = play(released, 'term-late-services');
    expect(later.speakers).toContain('Acting Health Minister');
    expect(later.speakers).not.toContain('Owin Dara');

    // not stacked on the departures the term already has
    for (const gone of ['voss_resigned', 'acting_chief_of_staff', 'salgado_resigned', 'kaval_resigned']) {
      expect(offered(gameAt(6, 2, { [gone]: true }), 'party-coalition-calendar'), gone).toBe(false);
      expect(offered(gameAt(6, 2, { [gone]: true, ...owed }), 'party-coalition-calendar'), gone).toBe(true);
    }
  });
});

describe('6.2: the ratings review, Baal and Kaval', () => {
  it('the bank\'s answer has a face for a clean ledger, one for arrears, and the Fund\'s reply', () => {
    const clean = gameAt(6, 2, { clean_ledger_rate: true });
    expect(offered(clean, 'fiscal-bank-reply')).toBe(true);
    expect(play(clean, 'fiscal-bank-reply').lines.join('\n')).toMatch(/They've cut our rate/);
    const arrears = gameAt(6, 2, { arrears: 12 });
    expect(play(arrears, 'fiscal-bank-reply').lines.join('\n')).toMatch(/marked us down/);
    const reply = gameAt(6, 2, { fiscal_payment_instruction: 'revised_terms_requested', fund_deferral_offer: 3 });
    const signed = play(reply, 'fiscal-bank-reply', [/sign the one-instalment deferral/i]);
    expect(signed.lines.join('\n')).toMatch(/Fund has signed.*interest this time/);
    expect(reply.state.flags.fiscal_bank_instruction).toBe('signed_deferral');
    expect(offered(gameAt(6, 2, {}), 'fiscal-bank-reply')).toBe(false);
    expect(offered(gameAt(6, 2, { arrears: 12, debt_default: true }), 'fiscal-bank-reply')).toBe(false);
  });

  const asked: Flags = { fff_negotiating_relationship: true };
  const curriculum = (game: Game) => play(game, 'party-fff-baal', [/tour, and the family hour/i]);

  it('Baal\'s offer is open to a president who dealt with the Front, and leaving it unanswered writes nothing', () => {
    expect(offered(gameAt(6, 2, {}), 'party-fff-baal')).toBe(false);
    const left = gameAt(6, 2, asked);
    expect(offered(left, 'party-fff-baal')).toBe(true);
    play(left, 'party-fff-baal');
    expect(left.state.flags.faith_concession).toBeUndefined();
    expect(left.state.flags.pulpit_tour).toBeUndefined();
    const holiday = gameAt(6, 3, asked);
    expect(offered(holiday, 'party-fff-baal')).toBe(true);
    play(holiday, 'party-fff-baal', [/day of prayer/i]);
    expect(holiday.state.flags.faith_concession).toBe('holiday');
    const hostile = gameAt(6, 2, asked);
    play(hostile, 'party-fff-baal', [/belong to the republic/i]);
    expect(hostile.state.flags.fff_baal_hostile).toBe(true);
    expect(hostile.state.compass.RELIG).toBeLessThan(gameAt(6, 2).state.compass.RELIG);
  });

  it('Kaval answers the curriculum in her own sitting when it comes first, and can resign only by that answer', () => {
    const game = gameAt(6, 2, asked);
    curriculum(game);
    expect(game.state.flags.faith_concession).toBe('curriculum');
    // the tour is a standing arrangement: approval in Tapira rests two points higher
    expect(game.state.regions.tapira!.base.approval).toBeCloseTo(gameAt(6, 2, asked).state.regions.tapira!.base.approval + 2);
    // the gate is widened: the sitting opens for the curriculum alone, with no room for a programme (after the green
    // case, whose meeting it belongs to)
    game.state.completedScenes.push('term-final-allocation');
    expect(offered(game, 'term-mandate-education-late')).toBe(true);
    const sitting = play(game, 'term-mandate-education-late', [/the promise stands/i]);
    expect(sitting.beats).toEqual(['curriculum']);
    expect(game.state.flags.curriculum_answer).toBe('kept');
    expect(game.state.flags.kaval_resigned).toBe(true);
    // first trigger hides the second
    game.state.chapter = 7; game.state.turn = 2;
    game.state.flags['initiative.transfers'] = true;
    expect(play(game, 'term-late-services').beats).not.toContain('curriculum');
    // and every later scene has an acting Education minister
    game.state.flags.crisis_brain_drain = true;
    expect(play(game, 'diplomacy-strawberry-terms').speakers).toContain('Acting Education Minister');
  });

  it('with room signed, the curriculum comes before the instructions and a compromise keeps her', () => {
    const game = gameAt(6, 2, { ...asked, 'mandate_open.education': true, midterm_budget_signed: true, 'who_pays_asked_late.education': true });
    curriculum(game);
    const sitting = play(game, 'term-mandate-education-late', [/voluntary hour/i]);
    expect(sitting.beats[0]).toBe('curriculum');
    expect(sitting.beats).toContain('instructions');
    expect(game.state.flags.curriculum_answer).toBe('voluntary');
    expect(game.state.flags.kaval_resigned).toBeUndefined();
    // without a promise the sitting is the ordinary one
    const plain = gameAt(6, 2, { 'mandate_open.education': true, midterm_budget_signed: true, 'who_pays_asked_late.education': true });
    expect(play(plain, 'term-mandate-education-late').beats).not.toContain('curriculum');
  });

  it('the fallback host at 7.2 carries the section when her sitting did not come after the promise', () => {
    const game = gameAt(6, 2, asked);
    curriculum(game);
    game.state.completedScenes.push('term-mandate-education-late');
    game.state.chapter = 7; game.state.turn = 2;
    expect(offered(game, 'term-late-services')).toBe(true);
    const services = play(game, 'term-late-services', [/i withdraw it/i]);
    // 7.2 is widened to every government (draft 2 D, 7.2): Dara's record follows the section
    expect(services.beats).toEqual(['curriculum', 'record']);
    expect(game.state.flags.curriculum_answer).toBe('withdrawn');
    expect(game.state.flags.faith_concession).toBe('withdrawn');
    expect(game.state.flags.kaval_resigned).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------------------------------------------
// 6.3

describe('6.3: Daur, the second works, Arenza, Strawberry', () => {
  const channel = (flags: Flags = {}) => { const game = gameAt(6, 3, { nf_channel: 'open', ...flags }); opinion(game, 'nf', 1); return game; };

  it('the Front\'s list is offered through an open channel and one clause buys the pact', () => {
    expect(offered(gameAt(6, 3, {}), 'party-nf-terms')).toBe(false);
    const cold = gameAt(6, 3, { nf_channel: 'open' }); opinion(cold, 'nf', -2);
    expect(offered(cold, 'party-nf-terms')).toBe(false);
    const left = channel();
    const sitting = play(left, 'party-nf-terms');
    expect(sitting.speakers).toEqual(expect.arrayContaining(['Henrick Daur', 'Caio Mertens']));
    expect(sitting.speakers).not.toContain('Edvar Solano');
    expect(left.state.flags.nf_pact).toBeUndefined();
    expect(left.state.flags.nf_channel).toBe('open');
    const port = channel();
    play(port, 'party-nf-terms', [/the port, and the survey/i]);
    expect(port.state.flags.nf_pact).toBe('tekoku');
    expect(port.state.resources.FC).toBe(188);
    const defense = channel({ jaguars_defunded: true });
    play(defense, 'party-nf-terms', [/guard restored/i]);
    expect(defense.state.flags.nf_pact).toBe('defense');
    expect(defense.state.flags.jaguars_restored).toBe(true);
    expect(labels(channel(), 'party-nf-terms', 'list').join()).not.toMatch(/guard restored/i);
    const declined = channel();
    play(declined, 'party-nf-terms', [/no clause/i]);
    expect(declined.state.flags.nf_channel).toBe('declined');
  });

  it('reads Kaval\'s answer on the curriculum, and a syllabus promised here goes to her next scene', () => {
    expect(labels(channel({ curriculum_answer: 'withdrawn' }), 'party-nf-terms', 'list').join()).not.toMatch(/the syllabus/i);
    const kept = channel({ curriculum_answer: 'kept', kaval_resigned: true });
    expect(play(kept, 'party-nf-terms', [/the syllabus/i]).lines.join('\n')).toMatch(/already found an hour a week for a pastor/);
    expect(kept.state.flags.nf_pact).toBe('curriculum');
    kept.state.chapter = 7; kept.state.turn = 2;
    expect(offered(kept, 'term-late-services')).toBe(false);
    // unanswered so far: the promise brings Kaval to the fallback host
    const fresh = channel();
    play(fresh, 'party-nf-terms', [/the syllabus/i]);
    fresh.state.chapter = 7; fresh.state.turn = 2;
    expect(offered(fresh, 'term-late-services')).toBe(true);
    play(fresh, 'term-late-services', [/i withdraw it/i]);
    expect(fresh.state.flags.nf_pact).toBe(false);
    expect(fresh.state.flags.nf_channel).toBe('declined');
  });

  it('the second works have one incident per project, and sanitation offers the periphery post', () => {
    expect(offered(gameAt(6, 3, {}), 'term-project-works-second')).toBe(false);
    for (const project of [1, 2, 3, 4, 5, 6]) {
      const game = gameAt(6, 3, { project2_awarded: project, 'control.project2': 'mixed' });
      expect(offered(game, 'term-project-works-second')).toBe(true);
      const cautious = play(game, 'term-project-works-second');
      // one answer to the incident, then Marne's extra order, which the first answer declines (the Treasury holds 200 here)
      expect(cautious.choices).toHaveLength(2);
      expect(cautious.choices[1]).toMatch(/keep the rest in the treasury/i);
      expect(game.state.flags.project4_awarded).toBeUndefined();
      expect(game.state.flags.project_delayed_r2, String(project)).toBe(true);
      expect(game.state.flags.corruption).toBeUndefined();
    }
    const police = gameAt(6, 3, { project2_awarded: 6 });
    play(police, 'term-project-works-second', [/police post/i]);
    expect(police.state.flags.periphery_security).toBe(true);
    expect(police.state.flags.periphery_post).toBe('police');
    const community = gameAt(6, 3, { project2_awarded: 6, 'project.6': 'awarded' });
    play(community, 'term-project-works-second', [/residents' committee/i]);
    expect(community.state.flags.periphery_post).toBe('community');
    // Marco answers for the post at the kitchen
    community.state.completedScenes.push('p3-marco');
    const building = play(community, 'personal-marco-kitchen').lines.join('\n');
    expect(building).toMatch(/night watch.*works yard/i);
    expect(building).not.toMatch(/first streets have their connections/i);
    const operating = gameAt(6, 3, { 'project.6': 'operating', periphery_security: true, periphery_post: 'community' });
    operating.state.completedScenes.push('p3-marco');
    const connected = play(operating, 'personal-marco-kitchen').lines.join('\n');
    expect(connected).toMatch(/our own people on the night shift/);
    expect(connected).toMatch(/first streets have their connections/i);
    const toll = gameAt(6, 3, { project2_awarded: 5 });
    play(toll, 'term-project-works-second', [/contractor pays what is asked/i]);
    expect(toll.state.flags.cartel_toll).toBe(true);
    const resigned = gameAt(6, 3, { project2_awarded: 3, salgado_resigned: true });
    expect(play(resigned, 'term-project-works-second').speakers).toContain('Acting Justice Minister');
  });

  it('Arenza is reachable on every route, with a cold face for a president who let the offer pass', () => {
    const trace = runRoute({ until: 6.3, skip: ['p2-arguedas'] });
    expect(slotOf(trace, 'term-arenza')).toBe('6.3');
    expect(trace.game.state.flags.np_seed).toBe(0);
    expect(trace.game.state.flags.arenza_terms).toBe('held');
    const cold = gameAt(6, 3, { np_seed: 0, arenza_visit_missed: true });
    const late = play(cold, 'term-arenza', [/late is better than absent/i]);
    expect(late.speakers).toEqual(['Celeste Aroun', 'Celeste Aroun', 'Celeste Aroun']);
    expect(cold.state.flags.arenza_terms).toBe('narrow');
    const warm = gameAt(6, 3, { np_seed: 2 });
    warm.state.completedScenes.push('p2-arguedas');
    play(warm, 'term-arenza', [/sign the shared operating arrangements/i]);
    expect(warm.state.flags.arenza_terms).toBe('signed');
    expect(warm.state.flags.arenza_cattle_quota).toBe(true);
    const narrow = gameAt(6, 3, { np_seed: 1 });
    narrow.state.completedScenes.push('p2-arguedas');
    play(narrow, 'term-arenza', [/customs article only/i]);
    expect(narrow.state.flags.arenza_terms).toBe('narrow');
    expect(narrow.state.flags.arenza_cattle_quota).toBeUndefined();
  });

  it('skipping the optional scenes of the chapter leaves a defined state', () => {
    const trace = runRoute({ until: 7.1, skip: [/^(party-fff-baal|party-nf-terms|term-arenza|term-project-works-second|personal-marco-kitchen|fiscal-payment-date|diplomacy-strawberry-terms)$/],
      setup: flagsAt('6.1', { fff_negotiating_relationship: true, nf_channel: 'open' }) });
    const f = trace.game.state.flags;
    expect(trace.warnings).toEqual([]);
    expect(f.arenza_terms).toBe('held');
    for (const unset of ['faith_concession', 'pulpit_tour', 'nf_pact', 'cv_price', 'project_delayed_r2', 'fiscal_payment_instruction', 'curriculum_answer']) expect(f[unset], unset).toBeUndefined();
    expect(f.nf_channel).toBe('open');
    expect(f.files_outcome).toBe('waiting');
    expect(f.amanda_status).toBe('stayed');
  });

  it('the Strawberry sitting is the face of the brain-drain crisis and floats from 6.2 to 7.3', () => {
    const fired = (chapter: number, turn: number, flags: Flags = {}) => gameAt(chapter, turn, { crisis_brain_drain: true, ...flags });
    for (const [chapter, turn] of [[6, 2], [6, 3], [7, 1], [7, 3]] as const) expect(offered(fired(chapter, turn), 'diplomacy-strawberry-terms'), `${chapter}.${turn}`).toBe(true);
    expect(offered(fired(6, 1), 'diplomacy-strawberry-terms')).toBe(false);
    expect(offered(fired(8, 1), 'diplomacy-strawberry-terms')).toBe(false);
    const gone = fired(6, 3);
    const move = play(gone, 'diplomacy-strawberry-terms');
    expect(move.beats).toEqual(['move']);
    expect(gone.state.flags.strawberry_status).toBe('relocated');
    const kept = fired(6, 3, { strawberry_research: true, 'initiative.higher_ed': true });
    const both = play(kept, 'diplomacy-strawberry-terms', [/match it/i]);
    expect(both.beats).toEqual(['move', 'agenda']);
    expect(kept.state.flags.strawberry_status).toBe('retained');
    expect(kept.state.resources.FC).toBe(190);
    // without a crisis the approved agenda plays alone in chapter 6
    const agenda = gameAt(6, 3, { strawberry_research: true, 'initiative.higher_ed': true });
    agenda.state.completedScenes.push('p3-strawberry');
    expect(play(agenda, 'diplomacy-strawberry-terms').beats).toEqual(['agenda']);
    expect(agenda.state.flags.strawberry_status).toBeUndefined();
  });

  it('an unanswered Strawberry leaves a defined state at 8.1', () => {
    const skipped: GameState = createState(content.world);
    skipped.crisis.brain_drain = { meter: 8, fired: true, signalled: true };
    skipped.chapter = 8; skipped.turn = 1;
    prepareChapterSixTurn(skipped);
    expect(skipped.flags.strawberry_status).toBe('relocated');
    const starved: GameState = createState(content.world);
    starved.crisis.brain_drain = { meter: BRAIN_DRAIN_THRESHOLD + 0.5, fired: false, signalled: true };
    starved.chapter = 8; starved.turn = 1;
    prepareChapterSixTurn(starved);
    expect(starved.flags.strawberry_status).toBe('leaving');
    const fine: GameState = createState(content.world);
    fine.crisis.brain_drain = { meter: 5, fired: false, signalled: false };
    fine.chapter = 8; fine.turn = 1;
    prepareChapterSixTurn(fine);
    expect(fine.flags.strawberry_status).toBeUndefined();
    expect(fine.flags.files_outcome).toBe('waiting');
    expect(crisis('brain_drain').threshold).toBe(BRAIN_DRAIN_THRESHOLD);
    // neglect alone does not fire it on the ordinary route
    const trace = runRoute({ until: 7.3 });
    expect(trace.game.state.flags.crisis_brain_drain).toBeUndefined();
  });
});

describe('6.3: Marco, Celia and Amanda', () => {
  it('Celia lives whenever her daughter went to the hospital or the clinics were left standing', () => {
    const state: GameState = createState(content.world);
    state.flags.celia_ill = true;
    expect(celiaRisk(state)).toBe(2);
    expect(celiaChance(state)).toBe(0);
    state.flags['budget.health'] = 'cut';
    expect(celiaRisk(state)).toBe(4);
    // two later decisions about her care count (B62): the care paid for at 4.3 and the physician Lucas sent
    expect(celiaRisk(Object.assign(createState(content.world), { flags: { ...state.flags, celia_private_care_paid: true, lucas_favour: 'accepted' } }))).toBe(2);
    expect(celiaRisk(Object.assign(createState(content.world), { flags: { ...state.flags, lucas_favour: 'declined' } }))).toBe(4);
    expect(celiaChance(state)).toBeCloseTo(CELIA_TUNING.floor + CELIA_TUNING.step);
    state.flags.seen_celia_ill = true;
    state.flags.celia_private_care_intent = true;
    expect(celiaChance(state)).toBe(0);
    state.flags.celia_specialist_priority_status = 3;
    delete state.flags.seen_celia_ill;
    delete state.flags.celia_private_care_intent;
    for (let i = 0; i < 10; i++) state.flags['x' + i] = true;
    expect(celiaChance(state)).toBeLessThanOrEqual(CELIA_TUNING.ceiling);
    // the roll is drawn once, at the start of 6.2, and only for a mother who was ill
    const rolled = (roll: number, ill: boolean) => {
      const s: GameState = createState(content.world);
      Object.assign(s.flags, { 'budget.health': 'cut', 'roll.celia_health': roll, ...(ill ? { celia_ill: true } : {}) });
      s.chapter = 6; s.turn = 1; prepareChapterSixTurn(s);
      expect(s.flags.celia_died).toBeUndefined();
      s.turn = 2; prepareChapterSixTurn(s);
      return s.flags.celia_died === true;
    };
    expect(rolled(0.01, true)).toBe(true);
    expect(rolled(0.9, true)).toBe(false);
    expect(rolled(0.01, false)).toBe(false);
  });

  const died = flagsAt('6.3', { celia_died: true });

  it('when Celia has died the farewell takes the turn: the crossroads is folded in and the kitchen waits for 7.1', () => {
    const trace = runRoute({ setup: all(died, flagsAt('6.3', { lucas_favour: 'accepted' })), until: 7.1, hear: /Lucas Belzens|Edvar Solano|route number|Ziara Keln/ });
    expect(trace.warnings).toEqual([]);
    expect(slotOf(trace, 'personal-celia-farewell')).toBe('6.3');
    expect(trace.played).not.toContain('personal-amanda-crossroads');
    expect(slotOf(trace, 'personal-marco-kitchen')).toBe('7.1');
    expect(trace.game.state.flags.amanda_status).toBe('stayed');
    expect(trace.game.state.flags.funeral).toBe('private');
    expect(stepsOf(trace, 'personal-celia-farewell')[0]!.heard.join()).toMatch(/physician he sent/);
  });

  it('the rivals at the funeral: Lucas\'s letter and Solano at the back, each with one warm answer', () => {
    const game = gameAt(6, 3, { celia_died: true, personal_balance: 6 });
    const funeral = play(game, 'personal-celia-farewell', [/let them in/i, /from my own account/i, /write back to him yourself/i, /thank him for coming/i]);
    expect(game.state.flags.funeral).toBe('public');
    expect(game.state.flags.personal_balance).toBe(3);
    expect(game.state.flags['bond.lucas']).toBe(1);
    expect(game.state.flags['bond.solano']).toBe(1);
    expect(funeral.speakers).toContain('Edvar Solano');
    expect(funeral.lines.join('\n')).toMatch(/speaks|takes your father's hand/);
    const cold = gameAt(6, 3, { celia_died: true });
    play(cold, 'personal-celia-farewell');
    expect(cold.state.flags['bond.lucas']).toBeUndefined();
    expect(cold.state.flags['bond.solano']).toBeUndefined();
    expect(cold.state.flags.funeral_shared).toBe(true);
  });

  it('Amanda says which course she sees, and the face of her question follows it', () => {
    const run = (flags: Flags, picks: RegExp[] = []) => {
      const game = gameAt(6, 3, flags);
      game.state.completedScenes.push('p1-first-night');
      return { game, played: play(game, 'personal-amanda-crossroads', picks) };
    };
    const open = run({});
    expect(open.played.lines.join('\n')).toMatch(/can't tell yet which president/);
    expect(open.played.beats).toEqual(['offer', 'close']);
    expect(open.game.state.flags.amanda_status).toBe('stayed');
    const hold = run({ path_hold: 4, lara_course: 'hold' }, [/take it now/i]);
    expect(hold.played.lines.join('\n')).toMatch(/kept more of it than I expected/);
    expect(hold.game.state.flags.amanda_status).toBe('moved_on');
    const harden = run({ path_harden: 4, lara_course: 'harden' }, [/hand over everything/i]);
    expect(harden.played.lines.join('\n')).toMatch(/write what you told them/);
    expect(harden.played.beats[0]).toBe('record');
    expect(harden.game.state.flags.amanda_status).toBe('witness');
    const corrupt = run({ lara_benefit: 2, lara_course: 'corrupt', amanda_private_contact: true }, [/lose the pages/i]);
    expect(corrupt.played.lines.join('\n')).toMatch(/your reasons exactly as you gave them/);
    expect(corrupt.game.state.flags.amanda_status).toBe('resigned');
    expect(corrupt.game.state.flags.lara_course_locked).toBe('corrupt');
    const estranged = run({ own_file: 'pending' }, [/lose the pages/i]);
    expect(estranged.game.state.flags.amanda_status).toBe('estranged');
    expect(estranged.game.state.flags.lara_course_locked).toBeUndefined();
    expect(run({ own_file: 'cooperate' }).game.state.flags.amanda_status).toBe('her_call');
    // she is not a minister: nothing replaces her lines
    expect(actingOffices(sceneOf('personal-amanda-crossroads'), run({ voss_resigned: true, salgado_resigned: true }).game.state).map(o => o.id)).not.toContain('amanda');
  });

  it('is required at 6.3 on the ordinary route', () => {
    const trace = runRoute({ until: 6.3 });
    expect(slotOf(trace, 'personal-amanda-crossroads')).toBe('6.3');
    expect(trace.game.state.flags.amanda_status).toBe('stayed');
    expect(slotOf(trace, 'personal-marco-kitchen')).toBe('6.3');
    expect(trace.game.state.flags.cv_price).toBeUndefined();
  });

  it('the kitchen knows what happened between them and ends on the platform ask', () => {
    const kitchen = (flags: Flags, picks: RegExp[] = []) => {
      const game = gameAt(6, 3, flags);
      game.state.completedScenes.push('p3-marco');
      opinion(game, 'marco', 3);
      return { game, played: play(game, 'personal-marco-kitchen', picks) };
    };
    const signed = kitchen({}, [/let you get on/i, /give me your pen/i]);
    expect(signed.game.state.flags.cv_price).toBe('signed');
    expect(signed.game.state.flags.marco_bond).toBe('held');
    expect(signed.game.state.compass.WELF).toBeGreaterThan(gameAt(6, 3).state.compass.WELF);
    expect(kitchen({}, [/let you get on/i, /keep my own programme/i]).game.state.flags.cv_price).toBe('declined');
    const arrested = kitchen({ marco_arrested: true }, [/i'd sign it again/i, /let you get on/i]);
    expect(arrested.played.beats[0]).toBe('arrested');
    expect(arrested.game.state.flags.marco_bond).toBe('broken');
    expect(arrested.played.beats).not.toContain('platform');
    const strained = kitchen({ marco_arrested: true }, [/wrong about the charge/i, /let you get on/i, /don't campaign against me/i]);
    expect(strained.game.state.flags.marco_bond).toBe('strained');
    expect(strained.game.state.flags.cv_price).toBe('warned');
    expect(kitchen({ marco_arrested: true, strike_amnesty: true }).played.beats).not.toContain('arrested');
    // the bus thread is kept
    const bus = kitchen({}, [/what are people asking/i, /send me the route number/i]);
    expect(bus.game.state.flags.marco_route_enquiry).toBe(true);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// The acting ministers.

describe('Ministers who can leave', () => {
  it('shows known changes of office in the Codex without changing the original character record', () => {
    const state = createState(content.world);
    const renata = state.actors.salgado!;
    expect(codexRole(renata, state)).toBe(renata.role);
    Object.assign(state.flags, { salgado_resigned: true, opp_party_leader: 'livia', amanda_status: 'resigned' });
    expect(codexRole(renata, state)).toBe('Former ' + renata.role);
    expect(codexRole(state.actors.livia!, state)).toBe('Leader of Order and Progress');
    expect(codexRole(state.actors.odel!, state)).toBe('Former leader of Order and Progress');
    expect(codexRole(state.actors.amanda!, state)).toBe('Former personal secretary');
  });

  it('four departure flags, one mechanism', () => {
    const state: GameState = createState(content.world);
    const speaking = (id: string) => withActingMinisters(sceneOf(id), state).beats.flatMap(b => b.steps).flatMap(s => (s.type === 'prose' ? [s.prose.speaker] : [])).filter(Boolean);
    expect(speaking('term-files-reckoning')).toEqual(expect.arrayContaining(['Renata Salgado', 'Aldric Voss', 'Livia Harvan']));
    Object.assign(state.flags, { salgado_resigned: true, voss_resigned: true, kaval_resigned: true, livia_resigned: true });
    const after = speaking('term-files-reckoning');
    expect(after).toEqual(expect.arrayContaining(['Acting Justice Minister', 'Acting Defense Minister', 'Acting Chief of Staff']));
    for (const name of ['Renata Salgado', 'Aldric Voss', 'Livia Harvan']) expect(after).not.toContain(name);
    expect(withActingMinisters(sceneOf('term-files-reckoning'), state).meta.portraits).toEqual(['kesht']);
    expect(speaking('diplomacy-strawberry-terms')).toContain('Acting Education Minister');
    // older scenes that write the short name are covered too
    expect(speaking('p2-files')).toContain('Acting Justice Minister');
  });

  it('Livia is replaced only where the scene is marked, and her two flags stay in step', () => {
    const state: GameState = createState(content.world);
    state.flags.acting_chief_of_staff = true;
    prepareChapterSixTurn(state);
    expect(state.flags.livia_resigned).toBe(true);
    const other: GameState = createState(content.world);
    other.flags.livia_resigned = true;
    prepareChapterSixTurn(other);
    expect(other.flags.acting_chief_of_staff).toBe(true);
    const unmarked = content.scenes.find(s => s.meta.extra.chief_of_staff !== true && s.meta.portraits.includes('livia'))!;
    expect(actingOffices(unmarked, state).map(o => o.id)).not.toContain('livia');
    expect(actingOffices(sceneOf('term-files-reckoning'), state).map(o => o.id)).toContain('livia');
  });

  it('a scene that shows the former minister in person can opt out', () => {
    const state: GameState = createState(content.world);
    state.flags.voss_resigned = true;
    const scene = sceneOf('term-barracks-warning');
    expect(actingOffices(scene, state).map(o => o.id)).toEqual(['voss']);
    const optedOut = { ...scene, meta: { ...scene.meta, extra: { ...scene.meta.extra, former_ministers: true } } };
    expect(actingOffices(optedOut, state)).toEqual([]);
  });
});

describe('The second works at handover', () => {
  it.each([
    [1, /stop the lorries/i, 'mine_hold', /weight slips/i],
    [1, /federal police on the road/i, 'mine_escort', /escort on every run/i],
    [1, /settle it locally/i, 'mine_toll', /local handling charge/i],
    [2, /wait for the licence/i, 'hub_wait', /shared the old equipment/i],
    [2, /approved supplier/i, 'hub_approved', /approved supplier/i],
    [2, /broker in Tarev/i, 'hub_broker', /customs receipt/i],
    [3, /Justice ministry/i, 'water_hearing', /photographs to court/i],
    [3, /reroute around/i, 'water_detour', /walked the whole detour/i],
    [3, /let the bend stand/i, 'water_estate', /estate's tanks/i],
    [4, /close the section/i, 'rail_close', /haulage bills/i],
    [4, /pay the family/i, 'rail_guards', /guard rota/i],
    [4, /operator carries it/i, 'rail_operator', /different sentence/i],
    [5, /other landings first/i, 'river_wait', /in pencil on the route/i],
    [5, /alongside the dredger/i, 'river_escort', /patrol hours/i],
    [5, /contractor pays/i, 'river_toll', /landing charge/i],
    [6, /lock the yard/i, 'pipes_lock', /kept their numbers/i],
    [6, /police post/i, 'pipes_police', /walks home past it/i],
    [6, /residents' committee/i, 'pipes_residents', /thumbprints/i],
  ] as const)('carries project %i decision %s to Marne', (project, pick, response, line) => {
    const game = gameAt(6, 3, { project2_awarded: project, 'control.project2': 'mixed' });
    play(game, 'term-project-works-second', [pick, /keep the rest/i]);
    expect(game.state.flags.works_second_response).toBe(response);
    const handover = gameAt(7, 3, { ...game.state.flags, project2_operating: project });
    const text = play(handover, 'term-delivery-late').lines.join(' ');
    expect(text).toMatch(line);
    expect(text.includes('lost weeks')).toBe(Boolean(game.state.flags.project_delayed_r2));
  });
});

describe('Chapter six publication boundaries', () => {
  const reports = (game: Game, prefix: string) => game.collectEdition().papers.flatMap(p => p.items)
    .filter(i => i.id.startsWith(prefix)).map(i => i.id.slice(prefix.length));
  it.each([
    [/ministries to publish/i, 'referrals'], [/still waiting/i, 'waiting'], [/off the record/i, ''],
  ] as const)('honours the district interview terms for %s', (pick, result) => {
    const game = gameAt(6, 1, { regional_visits: 3 });
    play(game, 'personal-regional-interview', [pick]);
    expect(reports(game, 'voice-regional-interview-')).toEqual(result ? [result] : []);
    expect(reports(game, 'voice-regional-interview-')).toEqual([]);
  });
  it.each([
    ['honoured', true, 'districts'], ['honoured', false, 'debts-honoured'],
    ['renegotiated', false, 'debts-renegotiated'], ['broken', false, 'debts-broken'],
  ] as const)('prints the public record of a %s agreement (quiet %s)', (outcome, quiet, report) => {
    const game = gameAt(6, 2, { bench_debts: outcome, bench_debts_quiet: quiet });
    expect(reports(game, 'n62-ledger-')).toEqual([report]);
  });
  it.each([true, false])('releases only a public procedural notice (%s)', publicNotice => {
    const game = gameAt(6, 1, { avros_notice_status: 'stayed', avros_notice_public: publicNotice });
    expect(reports(game, 'n61-ledger-avros-')).toEqual(publicNotice ? ['notice'] : []);
  });
  it.each([
    [/family hour/i, 'family-hour'], [/day of prayer/i, 'prayer-day'], [/door stays open/i, ''],
  ] as const)('only reports the terms of a tour Lara accepts (%s)', (pick, item) => {
    const game = gameAt(6, 2, { fff_negotiating_relationship: true });
    play(game, 'party-fff-baal', [pick]);
    const items = reports(game, 'n62-voice-').filter(id => ['family-hour', 'prayer-day'].includes(id));
    expect(items).toEqual(item ? [item] : []);
  });

  it.each([
    [/family and neighbours/i, 'private'], [/let them in/i, 'public'],
  ] as const)('remembers the September funeral in December (%s)', (pick, access) => {
    const game = gameAt(6, 3, { celia_died: true });
    const farewell = play(game, 'personal-celia-farewell', [pick]);
    expect(farewell.lines.join(' ')).toMatch(/in September/);
    const stories = game.collectEdition().papers.flatMap(p => p.items).filter(item => item.id.startsWith('n63-voice-funeral-'));
    expect(stories.map(item => item.id)).toEqual(['n63-voice-funeral-' + access]);
    expect(JSON.stringify(stories)).toContain('September');
    expect(JSON.stringify(stories)).not.toContain('buried this week');
  });

  it('withdraws the outstanding specialist appointment when Celia dies', () => {
    for (const died of [false, true]) {
      const game = gameAt(6, 2, { celia_specialist_requested: true, celia_died: died });
      game.state.completedScenes.push('p3-celia-ill');
      expect(game.isAvailable(game.scene('personal-specialist-appointment')!)).toBe(!died);
    }
  });
});
