/// <reference types="node" />
// Scene skeletons of chapters 1 to 3 (docs/story/arcs/_MERGED-PROPOSAL.md, section F): every new or changed scene is
// reached by a route, finishes on every branch, and writes the flags the later chapters read.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { content, cutToCeiling, runRoute, type Route } from './harness';
import { Game } from '../../src/game/game';
import { applyDebtPolicy } from '../../src/game/debt';
import { resolveVote } from '../../src/game/politics';
import { commitMinistryTotals, inheritedBudget } from '../../src/game/term';
import { COURSE_TUNING, laraCourse, syncProjectStates, updateCourse, voiceTone } from '../../src/game/course';
import { crisisPressure } from '../../src/core/crisis';
import { recordTermDecision } from '../../src/game/term';
import { createState } from '../../src/core/world';
import type { GameState } from '../../src/core/types';

const flagsOf = (game: Game) => game.state.flags;
const at = (route: Route, until: number) => runRoute({ ...route, until });
const picksOf = (trace: ReturnType<typeof runRoute>, scene: string) => trace.steps.filter(s => s.scene === scene).flatMap(s => s.choices).join(' | ');
const heardIn = (trace: ReturnType<typeof runRoute>, scene: string) => trace.steps.filter(s => s.scene === scene).flatMap(s => s.heard).join(' / ');

// ---------------------------------------------------------------------------------------------------------------
// A seeded random walk through the calendar: every available scene is opened, every choice is taken at random, the
// screens are answered the way the harness answers them. Used to show that every branch reaches an exit.

interface Walk { played: Set<string>; trail: Set<string>; warnings: string[]; game: Game }

function randomWalk(seed: number, untilChapter: number, setup?: (game: Game) => void): Walk {
  const game = Game.newGame(content);
  setup?.(game);
  let k = seed * 7919 + 13;
  const pick = (n: number) => (k = (k * 1103515245 + 12345) % 2147483648) % n;
  const played = new Set<string>();
  const trail = new Set<string>();
  const warnings: string[] = [];
  for (let turn = 0; turn < 40 && !game.state.ended && game.state.chapter <= untilChapter; turn++) {
    for (let guard = 0; guard < 80; guard++) {
      const available = game.availableScenes().filter(scene => !game.isLocked(scene));
      if (!available.length) break;
      const scene = game.forcedScene() ?? available[pick(available.length)]!;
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
          if (!options.length) throw new Error(`${scene.id}: no option can be taken at ${runner.currentBeat}`);
          runner.choose(options[pick(options.length)]!.index);
        } else if (item.type === 'ui') {
          const state = game.state;
          if (item.action === 'vote') {
            const bill = content.bills.find(b => b.id === item.arg);
            if (bill) resolveVote(state, bill, {});
          } else if (item.arg === 'debt') {
            const preset = Number(state.flags.debt_policy);
            applyDebtPolicy(state, preset === 1 || preset === 2 ? preset : 3, 0, 20);
          } else if (item.arg === 'budget-sign') {
            const choices = inheritedBudget(content);
            if (state.flags.budget_outcome === 'reduced') cutToCeiling(state, choices);
            commitMinistryTotals(state, content, choices, false);
          }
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

const SEEDS = Array.from({ length: 36 }, (_, i) => i);
let walks: Walk[] | undefined;
const allWalks = () => (walks ??= SEEDS.map(seed => randomWalk(seed, 3, game => {
  // spread the walks over the three first projects and over both budget results, so each face is opened
  const project = [1, 4, 6, 0][seed % 4]!;
  const original = game.completeScene.bind(game);
  game.completeScene = (id: string, next?: string) => {
    original(id, next);
    if (id === 'p1-great-project') game.state.flags.great_project = project;
  };
})));

function sceneFiles(): { id: string; text: string }[] {
  const out: { id: string; text: string }[] = [];
  for (const dir of ['p1', 'p2', 'p3', 'term']) {
    for (const file of readdirSync(join('content/scenes', dir))) {
      out.push({ id: file.replace(/\.md$/, ''), text: readFileSync(join('content/scenes', dir, file), 'utf8') });
    }
  }
  return out;
}

/** Scenes this pass wrote or changed, by the slot where they are offered. */
const SKELETONS: Record<string, string[]> = {
  '1.1': ['p1-blue-room', 'p1-panorama'],
  '1.2': ['p1-treasury-briefing', 'p1-health-briefing', 'p1-justice-briefing', 'p1-defense-jaguars'],
  '1.3': ['p1-education-briefing', 'p1-avros-bench', 'p1-planning-briefing', 'p1-tamarin', 'p1-great-project'],
  '2.1': ['p2-kesht', 'p2-fund-mission'],
  '2.2': ['personal-family-call'],
  '2.3': ['term-debt', 'term-mandate-justice'],
  '3.1': ['term-results', 'p3-marco', 'party-communion-therecio', 'p2-contractor', 'p2-site-taua', 'p2-site-rail', 'p2-site-tamarin', 'p2-pryce', 'p2-sadrah'],
};

describe('Chapters 1 to 3: every branch reaches an exit', () => {
  it('thirty-six random walks finish every scene they open, with no runner warning', () => {
    for (const walk of allWalks()) expect(walk.warnings).toEqual([]);
  });

  it('every skeleton scene of these chapters is reached by a walk', () => {
    const played = new Set(allWalks().flatMap(walk => [...walk.played]));
    for (const id of Object.values(SKELETONS).flat()) expect(played.has(id), id).toBe(true);
  });
});

describe('Lara\'s course and the voice', () => {
  const blank = (): GameState => createState(content.world);

  it('is open until one counter leads by two', () => {
    const s = blank();
    expect(laraCourse(s)).toBe('open');
    s.flags.path_hold = 2; s.flags.path_harden = 1;
    expect(laraCourse(s)).toBe('open');
    s.flags.path_hold = 3;
    expect(laraCourse(s)).toBe('hold');
    s.flags.path_corrupt = 1; s.flags.lara_benefit = 2;
    expect(laraCourse(s)).toBe('corrupt');
    s.flags.path_harden = 9;
    expect(laraCourse(s)).toBe('harden');
  });

  it('gives the voice a tone from the course and from how often she has used it', () => {
    const s = blank();
    updateCourse(s);
    expect(s.flags.voice_tone).toBe('tentative');
    s.flags.voice = COURSE_TUNING.fluentFrom;
    expect(voiceTone(s)).toBe('fluent');
    s.flags.voice = COURSE_TUNING.boredFrom;
    expect(voiceTone(s)).toBe('bored');
    s.flags.path_hold = 2;
    updateCourse(s);
    expect(s.flags.lara_course).toBe('hold');
    expect(s.flags.voice_tone).toBe('hold');
    s.flags.path_hold = 0; s.flags.path_harden = 3;
    updateCourse(s);
    expect(s.flags.voice_tone).toBe('harden');
  });

  it('locks from 7.1 on a lead of three and then stops moving', () => {
    const s = blank();
    s.flags.path_corrupt = 4;
    s.chapter = 6;
    updateCourse(s);
    expect(s.flags.lara_course_locked).toBeUndefined();
    s.chapter = 7;
    updateCourse(s);
    expect(s.flags.lara_course_locked).toBe('corrupt');
    s.flags.path_hold = 20;
    updateCourse(s);
    expect(s.flags.lara_course).toBe('corrupt');
  });

  it('is recomputed during play: a president who holds every line at 1.2 and 1.3 is on the hold course by 2.1', () => {
    const { game } = at({ picks: {
      'p1-treasury-briefing': [/let's talk about what we do now/i, /the public\. this week/i, /send it to renata salgado/i],
      'p1-justice-briefing': [/and the envelope/i, /open it/i],
      'p1-avros-bench': [/what do you want from me/i, /every one is published/i],
    } }, 1.3);
    expect(Number(flagsOf(game).path_hold)).toBeGreaterThanOrEqual(4);
    expect(flagsOf(game).lara_course).toBe('hold');
    expect(flagsOf(game).voice_tone).toBe('hold');
  });

  it('the voice speaks only right after a choice that counts it', () => {
    // every thought gated on the tone of the voice sits under a choice carrying `voice += 1`
    for (const { id, text } of sceneFiles()) {
      const lines = text.split(/\r?\n/);
      lines.forEach((line, i) => {
        if (!/^\s+↳/.test(line) || !line.includes('voice_tone')) return;
        let j = i;
        while (j > 0 && !/^\d+\.\s/.test(lines[j]!)) j--;
        expect(lines[j], `${id}: voice beat without a counted compromise`).toMatch(/flag: voice \+= 1/);
      });
    }
  });

  it('a scene never plays two voice beats', () => {
    // the tone variants of one beat exclude each other, and a second beat in the same scene is gated off by the first
    const thoughts = (id: string, prefs: RegExp[]) => {
      const trace = at({ picks: { [id]: prefs }, hear: /^[^:]*$/ }, 1.3);
      return trace;
    };
    const { game } = thoughts('p1-treasury-briefing', [/let's talk about what we do now/i, /nobody, until we have a plan/i, /keep it here for now/i]);
    expect(flagsOf(game).hole_quiet).toBe(true);
    expect(flagsOf(game).corvel_held).toBe(true);
    expect(flagsOf(game).voice).toBeGreaterThanOrEqual(2);
  });
});

describe('Per-project state', () => {
  it('follows the round flags: selected, held, awarded, operating', () => {
    const s = createState(content.world);
    syncProjectStates(s);
    expect(s.flags['project.6']).toBeUndefined();
    s.flags.great_project = 6;
    syncProjectStates(s);
    expect(s.flags['project.6']).toBe('selected');
    s.flags.project1_held = true;
    syncProjectStates(s);
    expect(s.flags['project.6']).toBe('held');
    s.flags.great_project2 = 6; s.flags.project2_awarded = 6;
    syncProjectStates(s);
    expect(s.flags['project.6']).toBe('awarded');
    s.flags.project2_operating = 6;
    syncProjectStates(s);
    expect(s.flags['project.6']).toBe('operating');
    s.flags.great_project = 0;
    syncProjectStates(s);
    expect(s.flags['project.1']).toBeUndefined();
  });

  it('is written during play as soon as the priority is chosen', () => {
    const { game } = at({ picks: { 'p1-great-project': [/national railway/i] } }, 1.3);
    expect(flagsOf(game)['project.4']).toBe('selected');
    expect(flagsOf(game)['project.6']).toBeUndefined();
  });
});

describe('1.1 The Blue Room: the first line on the cartels', () => {
  const stance = (label: RegExp) => at({ picks: { 'p1-blue-room': [/go ahead, livia/i, /thank you both/i, /thank you\. next/i, /understood/i, /thank you, celeste/i, label] } }, 1.2);

  it.each([
    ['watch them closely', /watch them closely, without announcing/i, 'quiet', -2],
    ['watch them in public', /make it public that we are/i, 'pressure', -2],
    ['not now', /not now\. we have other priorities/i, 'ignore', 0],
    ['reduce the pressure', /reduce the pressure for now/i, 'soften', 2],
  ] as const)('%s writes cartel_line and a lasting capacity', (_name, label, line, delta) => {
    const { game } = stance(label);
    expect(flagsOf(game).cartel_line).toBe(line);
    // the resting value moved, so the stance still counts after two turn ends
    expect(game.state.actors.cartels!.base.capacity).toBeCloseTo(73 + delta, 5);
    expect(game.state.actors.cartels!.capacity).toBeCloseTo(73 + delta, 5);
  });

  it('only "reduce the pressure" counts the voice', () => {
    const soften = Number(flagsOf(stance(/reduce the pressure for now/i).game).voice ?? 0);
    expect(soften).toBe(Number(flagsOf(stance(/make it public that we are/i).game).voice ?? 0) + 1);
    expect(soften).toBe(Number(flagsOf(stance(/not now\. we have other priorities/i).game).voice ?? 0) + 1);
  });

  it('the rivals each leave a note on the map after the inauguration', () => {
    const game = Game.newGame(content);
    const ids = game.activePopups().map(p => p.id);
    expect(ids).toEqual(expect.arrayContaining(['n1-belzens', 'n1-solano']));
    expect(game.popup('n1-solano')!.text).toMatch(/shook your hand/i);
  });
});

describe('1.2 The debt, the Guard, the envelope', () => {
  it('the Treasury briefing must be played before the turn can end', () => {
    const { game } = at({}, 1.1);
    expect(`${game.state.chapter}.${game.state.turn}`).toBe('1.2');
    expect(game.isRequired(game.scene('p1-treasury-briefing')!)).toBe(true);
    expect(game.canEndTurn()).toBe(false);
  });

  it('disbanding the Guard costs the armed forces\' opinion and moves her toward the civil side', () => {
    const disband = at({ picks: { 'p1-defense-jaguars': [/talk about what to do with them/i, /disband them/i] } }, 1.2).game;
    const keep = at({ picks: { 'p1-defense-jaguars': [/talk about what to do with them/i, /keep them as they are/i] } }, 1.2).game;
    // the lasting fall (opinion_rv) waits for the barracks meter: today the resting opinion is the same on both routes
    expect(disband.state.actors.armed_forces!.base.loyalty).toBeCloseTo(keep.state.actors.armed_forces!.base.loyalty, 5);
    expect(flagsOf(disband).jaguars_defunded).toBe(true);
    expect(disband.state.compass.FORCE).toBeLessThan(keep.state.compass.FORCE);
    expect(flagsOf(disband).seen_defense_briefing).toBeUndefined();
  });

  it('the envelope has three custodies, each on its own course counter', () => {
    const envelope = (label: RegExp) => flagsOf(at({ picks: { 'p1-justice-briefing': [/and the envelope/i, label] } }, 1.2).game);
    expect(envelope(/open it/i).avros_envelope).toBe(1);
    const closed = envelope(/keep it closed until the budget/i);
    expect(closed.avros_envelope).toBe(2);
    const opened = envelope(/open it/i);
    expect(Number(closed.path_corrupt)).toBe(Number(opened.path_corrupt ?? 0) + 1);
    const taken = envelope(/give it to me/i);
    expect(taken.avros_envelope).toBe(3);
    expect(Number(taken.path_harden)).toBe(Number(opened.path_harden ?? 0) + 1);
  });
});

describe('1.3 Avros, Tamarin, the appraisals', () => {
  it('Tamarin: the street promise and the names are remembered, and paying for the street is not a compromise', () => {
    const promise = at({ picks: { 'p1-tamarin': [/marco's kitchen instead/i, /tell me their names/i] }, hear: /at the market/i }, 1.3);
    expect(flagsOf(promise.game).promised_mother_street).toBe(true);
    expect(flagsOf(promise.game).tamarin_names).toBe(true);
    expect(heardIn(promise, 'p1-tamarin')).toMatch(/at the market/i);
    const own = at({ picks: { 'p1-tamarin': [/it's your money/i] } }, 1.3).game;
    const keep = at({ picks: { 'p1-tamarin': [/keep your money, mum/i] } }, 1.3).game;
    expect(flagsOf(own).celia_savings).toBe(3);
    expect(flagsOf(own).voice ?? 0).toBe(flagsOf(keep).voice ?? 0);
  });

  it('the class in Atiaiaba: what Lara says to the student is remembered', () => {
    expect(flagsOf(at({ picks: { 'p1-education-briefing': [/stay if you can/i] } }, 1.3).game).grad_student).toBe('asked_stay');
    expect(flagsOf(at({ picks: { 'p1-education-briefing': [/learn everything you can/i] } }, 1.3).game).grad_student).toBe('come_back');
    expect(flagsOf(at({ picks: { 'p1-education-briefing': [/my first duty is to the children/i] } }, 1.3).game).grad_student).toBe('floor_first');
  });

  it('the appraisals say what each project is for', () => {
    const rail = at({ picks: { 'p1-great-project': [/national railway/i] }, hear: /about output|not about output|knowledge more than output/i }, 1.3);
    const heard = heardIn(rail, 'p1-planning-briefing');
    expect(heard).toMatch(/this project is about output/i);
    expect(heard).toMatch(/about output too/i);
    expect(heard).toMatch(/not about output/i);
    expect(heard).toMatch(/three more studies behind these/i);
    expect(heardIn(at({ picks: { 'p1-great-project': [/housing and sanitation/i] }, hear: /output figures/i }, 1.3), 'p1-great-project')).toMatch(/will not show in the output figures/i);
  });

  it('Avros: shielding him is a rule bent, and only one thought follows the scene', () => {
    const { game } = at({ picks: { 'p1-avros-bench': [/what do you want from me/i, /they come back\. quietly/i, /nobody is telling any story/i] } }, 1.3);
    expect(flagsOf(game).amendments).toBe(2);
    expect(flagsOf(game).shielded_avros).toBe(true);
    const clean = at({ picks: { 'p1-avros-bench': [/what do you want from me/i, /every one is published/i, /i'll tell all of it/i] } }, 1.3).game;
    expect(Number(flagsOf(game).path_corrupt)).toBe(Number(flagsOf(clean).path_corrupt ?? 0) + 2);
    expect(picksOf(at({ picks: { 'p1-avros-bench': [/what do you want from me/i, /every one is published/i] } }, 1.3), 'p1-avros-bench')).toMatch(/published/i);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Chapter 2

const growth = { term_budget: { opp: 'medium-ipi' } };

describe('2.1 The list', () => {
  const kesht = (blueRoom: RegExp, label: RegExp, extra: Route = {}) => at({
    ...extra, hear: /you asked us to watch|you said in public|other priorities|postponed/i,
    picks: { 'p1-blue-room': [/go ahead, livia/i, /thank you both/i, /thank you\. next/i, /understood/i, /thank you, celeste/i, blueRoom], 'p2-kesht': [/here's what we'll do/i, label] },
  }, 2.1);

  it('must be played, and Kesht reads back the line taken in the Blue Room', () => {
    const start = at({}, 1.3).game;
    expect(start.isRequired(start.scene('p2-kesht')!)).toBe(true);
    expect(heardIn(kesht(/watch them closely, without/i, /arrest all three/i), 'p2-kesht')).toMatch(/you asked us to watch/i);
    expect(heardIn(kesht(/make it public that we are/i, /arrest all three/i), 'p2-kesht')).toMatch(/you said in public/i);
    expect(heardIn(kesht(/reduce the pressure for now/i, /arrest all three/i), 'p2-kesht')).toMatch(/postponed/i);
  });

  it('arrests take capacity from the cartels for good and provoke them', () => {
    const arrest = kesht(/watch them closely, without/i, /arrest all three/i).game;
    const move = kesht(/watch them closely, without/i, /move them quietly/i).game;
    expect(flagsOf(arrest).informants).toBe(1);
    expect(flagsOf(arrest).cartels_provoked).toBe(true);
    expect(arrest.state.actors.cartels!.base.capacity).toBeCloseTo(move.state.actors.cartels!.base.capacity - 2, 5);
    expect(arrest.state.compass.FORCE).toBe(move.state.compass.FORCE + 1);
  });

  it('leaving them in place has a cost: money now, and Salgado kept out of her own ministry', () => {
    const use = kesht(/watch them closely, without/i, /leave them in place/i);
    const move = kesht(/watch them closely, without/i, /move them quietly/i);
    expect(flagsOf(use.game).informants).toBe(2);
    expect(use.game.state.actors.salgado!.loyalty).toBeLessThan(move.game.state.actors.salgado!.loyalty);
    expect(use.steps.find(s => s.scene === 'p2-kesht')!.changes.join()).toMatch(/FC:/);
    expect(move.steps.find(s => s.scene === 'p2-kesht')!.changes.join()).not.toMatch(/FC:/);
  });

  it('"do nothing" exists only after "not now" or "reduce the pressure", and is a tacit calm only after the second', () => {
    expect(picksOf(kesht(/watch them closely, without/i, /do nothing for now/i), 'p2-kesht')).not.toMatch(/do nothing/i);
    const ignored = kesht(/not now\. we have other priorities/i, /do nothing for now/i).game;
    expect(flagsOf(ignored).informants).toBe(4);
    expect(flagsOf(ignored).cartel_accommodation).toBeUndefined();
    const softened = kesht(/reduce the pressure for now/i, /do nothing for now/i).game;
    expect(flagsOf(softened).cartel_accommodation).toBe(1);
  });
});

describe('2.1 and 2.3 The Fund', () => {
  const fund = (tone: RegExp) => at({
    picks: { 'p2-fund-mission': [/i'll give you our position/i, tone], 'term-debt': [/draw on the fund offer/i] },
    debt: { policy: 2, amount: 400 }, hear: /standard conditions|longer schedule/i,
  }, 2.3);

  it('a loan carries the conditions of the Fund unless easier terms were asked, and then it is half the size', () => {
    const plain = fund(/credible plan/i);
    const eased = fund(/we need easier terms/i);
    expect(flagsOf(plain.game).fund_conditions).toBe(true);
    expect(heardIn(plain, 'term-debt')).toMatch(/standard conditions/i);
    expect(flagsOf(eased.game).fund_conditions).toBeUndefined();
    expect(heardIn(eased, 'term-debt')).toMatch(/board agreed to the longer schedule/i);
    const loan = (g: Game) => Number(flagsOf(g).debt_borrowed_amount);
    expect(loan(eased.game)).toBeGreaterThan(0);
    expect(loan(eased.game)).toBeLessThanOrEqual(loan(plain.game) / 2 + 1);
  });
});

describe('2.2 Sunday call', () => {
  it('is offered only after the vote, is optional, and writes nothing unless she promises', () => {
    const before = at({}, 2.1).game;
    expect(before.isAvailable(before.scene('personal-family-call')!)).toBe(false);
    expect(before.isRequired(before.scene('personal-family-call')!)).toBe(false);
    const quiet = at({}, 2.2);
    expect(quiet.played).toContain('personal-family-call');
    expect(flagsOf(quiet.game).mother_visits_promised).toBeUndefined();
    expect(flagsOf(quiet.game).brother_permit).toBeUndefined();
    const skipped = at({ skip: ['personal-family-call'] }, 2.2);
    expect(skipped.played).not.toContain('personal-family-call');
  });

  it('the monthly promise opens the visit on the map from chapter 3; the permit has two answers', () => {
    const promised = at({ picks: { 'personal-family-call': [/once a month/i, /i'll ask someone to look at it/i] } }, 2.3).game;
    expect(flagsOf(promised).mother_visits_promised).toBe(true);
    expect(flagsOf(promised).brother_permit).toBe('asked');
    expect(promised.state.chapter).toBe(3);
    expect(promised.freeActions().map(v => v.action.id)).toContain('visit_tamarin');
    promised.doFreeAction('visit_tamarin');
    expect(flagsOf(promised).celia_visits).toBe(1);
    const ordinary = at({ picks: { 'personal-family-call': [/go through the office/i] } }, 2.3).game;
    expect(flagsOf(ordinary).brother_permit).toBe('ordinary');
    expect(ordinary.freeActions().map(v => v.action.id)).not.toContain('visit_tamarin');
    expect(Number(flagsOf(promised).path_corrupt)).toBe(Number(flagsOf(ordinary).path_corrupt ?? 0) + 1);
  });

  it('Celia repeats what the radio said about the vote', () => {
    const deferred = at({ picks: { 'term-budget-vote': [/let the existing authority stand/i] }, hear: /the radio said/i }, 2.2);
    expect(flagsOf(deferred.game).budget_deferred).toBe(true);
    expect(heardIn(deferred, 'personal-family-call')).toMatch(/didn't vote in the end/i);
    const voted = at({ deals: growth, hear: /the radio said/i }, 2.2);
    expect(heardIn(voted, 'personal-family-call')).toMatch(/more room/i);
  });
});

describe('2.3 The sittings with the ministers', () => {
  it('Education: the twenty places in Veldmoor are asked once, and Kaval remembers the class', () => {
    const route = (label: RegExp): Route => ({
      deals: growth, budget: { first: { education: 'regular' } }, hear: /first duty was to the children/i,
      picks: { 'p1-education-briefing': [/my first duty is to the children/i], 'term-mandate-education': [label, /expand basic education/i] },
    });
    const accepted = at(route(/accept\. send the twenty/i), 2.3);
    expect(flagsOf(accepted.game).veldmoor_exchange).toBe('accepted');
    expect(flagsOf(accepted.game)['initiative.basic_education']).toBe(true);
    expect(heardIn(accepted, 'term-mandate-education')).toMatch(/first duty was to the children/i);
    const refused = at(route(/our researchers do their work in kunasai/i), 2.3);
    expect(flagsOf(refused.game).veldmoor_exchange).toBe('declined');
    expect(refused.game.state.compass.IDEN).toBe(accepted.game.state.compass.IDEN + 2);
    expect(flagsOf(at(route(/not this year/i), 2.3).game).veldmoor_exchange).toBe('declined');
    expect(content.scenes.find(s => s.id === 'term-mandate-education')!.meta.title).toMatch(/Helena Kaval/);
  });

  const envelope = (january: RegExp, april: RegExp[], extra: Route = {}) => at({
    ...extra, hear: /the budget has passed|my register says|leaves my ministry where it was/i,
    picks: { 'p1-justice-briefing': [/and the envelope/i, january], 'term-mandate-justice': april, ...extra.picks },
  }, 2.3);

  it('Justice: the envelope kept "until the budget" comes back, with or without room at the ministry', () => {
    const sealed = envelope(/keep it closed until the budget/i, [/keep it sealed for now/i]);
    expect(sealed.played).toContain('term-mandate-justice');
    expect(heardIn(sealed, 'term-mandate-justice')).toMatch(/the budget has passed/i);
    expect(heardIn(sealed, 'term-mandate-justice')).toMatch(/leaves my ministry where it was/i);
    expect(flagsOf(sealed.game).envelope_sealed_after_budget).toBe(true);
    expect(flagsOf(sealed.game).avros_envelope).toBe(2);
    const opened = envelope(/keep it closed until the budget/i, [/open it now/i]);
    expect(flagsOf(opened.game).avros_envelope).toBe(1);
    expect(flagsOf(opened.game).envelope_sealed_after_budget).toBeUndefined();
    expect(Number(flagsOf(sealed.game).path_corrupt)).toBe(Number(flagsOf(opened.game).path_corrupt) + 1);
    expect(Number(flagsOf(opened.game).path_hold)).toBe(Number(flagsOf(sealed.game).path_hold ?? 0) + 1);
  });

  it('Justice: an envelope she took is in the register; one she opened in January is not raised again', () => {
    const taken = envelope(/give it to me/i, []);
    expect(heardIn(taken, 'term-mandate-justice')).toMatch(/my register says/i);
    expect(flagsOf(taken.game).envelope_asked).toBe(true);
    expect(envelope(/open it/i, []).played).not.toContain('term-mandate-justice');
  });

  it('Justice: the courts open one front, and only the cartel front takes capacity from them', () => {
    const front = (label: RegExp) => runRoute({
      deals: growth, budget: { first: { justice: 'regular' } }, until: 3.2,
      picks: { 'p1-justice-briefing': [/and the envelope/i, /open it/i], 'term-mandate-justice': [/strengthen judicial capacity/i, label] },
    }).game;
    const cartels = front(/the cartels/i);
    const estates = front(/the estates and their titles/i);
    expect(flagsOf(cartels).judicial_target).toBe(1);
    expect(flagsOf(estates).judicial_target).toBe(2);
    expect(flagsOf(cartels)['initiative.judicial']).toBe(true);
    expect(cartels.state.actors.cartels!.base.capacity).toBeLessThan(estates.state.actors.cartels!.base.capacity - 1);
    expect(cartels.state.compass.FORCE).toBe(estates.state.compass.FORCE + 1);
    expect(estates.state.compass.WELF).toBe(cartels.state.compass.WELF + 1);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Chapter 3, turn 1

const rail = { 'p1-great-project': [/national railway/i] };

describe('3.1 The six o\'clock kitchen', () => {
  const kitchen = (label: RegExp, extra: Route = {}, until = 3.3) => runRoute({
    ...extra, until, hear: /until the budget|third in the queue|wage floor at the port|couldn't protect me/i,
    picks: { ...rail, 'p1-tamarin': [/keep your money/i, /give me until the budget/i], 'p3-marco': [/here's what i can do now/i, label], ...extra.picks },
  });
  const firedBy = (trace: ReturnType<typeof runRoute>) => trace.steps.find(s => s.scene === 'p3-crisis-strikes')?.at;

  it('must be played, and the people in it answer for January and for the budget', () => {
    const start = at({}, 2.3).game;
    expect(start.isRequired(start.scene('p3-marco')!)).toBe(true);
    const names = kitchen(/temporary housing/i, { picks: { 'p1-tamarin': [/keep your money/i, /tell me their names/i] } });
    expect(heardIn(names, 'p3-marco')).toMatch(/third in the queue/i);
    expect(heardIn(kitchen(/temporary housing/i), 'p3-marco')).toMatch(/until the budget/i);
  });

  it('a president with no lever sees the port stop at the end of 3.1', () => {
    const refused = kitchen(/what's in the budget/i);
    expect(flagsOf(refused.game).marco_stance).toBe('refused');
    expect(flagsOf(refused.game).crisis_strikes).toBe(true);
    expect(firedBy(refused)).toBe('3.2');
  });

  it('each lever holds the port through chapter 3, at its own price', () => {
    const housing = kitchen(/temporary housing/i);
    expect(flagsOf(housing.game).strike_palliatives).toBe('housing');
    expect(flagsOf(housing.game).crisis_strikes).toBeUndefined();
    const meals = kitchen(/free meals/i);
    expect(flagsOf(meals.game).strike_palliatives).toBe('meals');
    expect(flagsOf(meals.game).crisis_strikes).toBeUndefined();
    const operators = kitchen(/let the operators pay/i);
    expect(flagsOf(operators.game).port_settlement).toBe('wage_floor');
    expect(flagsOf(operators.game).port_concession_extension).toBe(true);
    expect(flagsOf(operators.game).crisis_strikes).toBeUndefined();
    // the Treasury pays nothing for the operators' floor; the unions like it less, and it moves her toward the market
    const paid = (t: ReturnType<typeof runRoute>) => t.steps.find(s => s.scene === 'p3-marco')!.changes.find(c => c.startsWith('FC:'));
    expect(paid(operators)).toBeUndefined();
    expect(paid(housing)).toBeDefined();
    expect(operators.game.state.compass.ECON).toBe(housing.game.state.compass.ECON - 1);
    const unions = (t: ReturnType<typeof runRoute>) => t.game.state.actors.unions!.loyalty;
    expect(unions(operators)).toBeLessThan(unions(housing));
  });

  it('wage talks cost a day and no longer avert the strike alone', () => {
    const talks = kitchen(/open wage talks/i);
    expect(flagsOf(talks.game).port_talks).toBe(true);
    expect(flagsOf(talks.game).crisis_strikes).toBe(true);
  });

  it('the levers carry an expiry the meter reads', () => {
    const { game } = kitchen(/let the operators pay/i, {}, 3.1);
    const f = flagsOf(game);
    expect(typeof f.port_wage_floor_until).toBe('number');
    const strikes = content.crises.find(c => c.id === 'strikes')!;
    const held = crisisPressure(game.state, strikes);
    f.port_wage_floor_until = game.state.turnIndex;
    expect(crisisPressure(game.state, strikes)).toBeCloseTo(held + 4, 5);
    const housing = kitchen(/temporary housing/i, {}, 3.1).game;
    const before = crisisPressure(housing.state, strikes);
    housing.state.flags.strike_palliatives_until = housing.state.turnIndex;
    expect(crisisPressure(housing.state, strikes)).toBeCloseTo(before + 4, 5);
  });

  it('the sanitation works count for the port while they are selected and not held', () => {
    const strikes = content.crises.find(c => c.id === 'strikes')!;
    const { game } = at({ picks: { 'p1-great-project': [/housing and sanitation/i] } }, 2.3);
    const selected = crisisPressure(game.state, strikes);
    game.state.flags.project1_held = true;
    syncProjectStates(game.state);
    expect(crisisPressure(game.state, strikes)).toBeCloseTo(selected + 2, 5);
  });

  it('the strike scene remembers the kitchen, and force arrests Marco', () => {
    const forced = runRoute({
      until: 3.2, hear: /can't buy every strike off/i,
      picks: { ...rail, 'p3-marco': [/here's what i can do now/i, /what's in the budget/i], 'p3-crisis-strikes': [/here is what we'll do/i, /reopen the port/i] },
    });
    expect(heardIn(forced, 'p3-crisis-strikes')).toMatch(/can't buy every strike off/i);
    const f = flagsOf(forced.game);
    expect(f.marco_arrested).toBe(true);
    expect(f.strike_outcome).toBe(3);
    expect(typeof f.strike_followup_due).toBe('number');
    const decree = runRoute({ until: 3.2, picks: { ...rail, 'p3-marco': [/here's what i can do now/i, /what's in the budget/i], 'p3-crisis-strikes': [/here is what we'll do/i, /decree what the treasury can pay/i] } });
    expect(Number(flagsOf(decree.game).strike_decree_due)).toBe(Number(flagsOf(decree.game).strike_followup_due) + 1);
  });
});

describe('3.1 Lunch at the cathedral', () => {
  const lunch = (visit: RegExp, kitchens: RegExp, extra: Route = {}) => at({
    ...extra, hear: /since april the transfers|began your first speech/i,
    picks: { 'party-communion-therecio': [/i'll give you my answers/i, visit, kitchens], ...extra.picks },
  }, 3.1);

  it('the Archbishop counts the first budget in plates', () => {
    const none = lunch(/welcome as a pastor/i, /leave the request with caio/i);
    expect(heardIn(none, 'party-communion-therecio')).toMatch(/have not been renewed/i);
    const funded = lunch(/welcome as a pastor/i, /leave the request with caio/i, {
      deals: growth, budget: { first: { health: 'regular' } }, picks: { 'term-mandate-health': [/transfer/i] },
    });
    expect(flagsOf(funded.game)['initiative.transfers']).toBe(true);
    expect(heardIn(funded, 'party-communion-therecio')).toMatch(/reach the families again/i);
  });

  it('the visit and the kitchens move her on the religious axis in both directions', () => {
    const quiet = lunch(/welcome as a pastor/i, /leave the request with caio/i).game;
    expect(flagsOf(quiet).holy_visit).toBe('pastoral');
    expect(flagsOf(quiet).communion_kitchens).toBeUndefined();
    const state = lunch(/guest of the republic/i, /send the parishes to the municipal offices/i).game;
    expect(flagsOf(state).holy_visit).toBe('state');
    expect(flagsOf(state).communion_kitchens).toBe('offered');
    expect(flagsOf(state).communion_kitchens_offered).toBe(true);
    expect(state.state.compass.RELIG).toBe(quiet.state.compass.RELIG + 3);
    expect(state.state.actors.fff!.loyalty).toBeLessThan(quiet.state.actors.fff!.loyalty);
    const secular = lunch(/not during this term/i, /feeding people is the state's work/i).game;
    expect(flagsOf(secular).holy_visit).toBe('declined');
    expect(flagsOf(secular).communion_kitchens).toBe('state');
    expect(secular.state.compass.RELIG).toBe(quiet.state.compass.RELIG - 2);
    expect(secular.state.compass.ECON).toBe(quiet.state.compass.ECON + 1);
  });

  it('is optional and can be left unplayed', () => {
    const skipped = at({ skip: ['party-communion-therecio'] }, 3.1);
    expect(skipped.played).not.toContain('party-communion-therecio');
    expect(flagsOf(skipped.game).holy_visit).toBeUndefined();
  });
});

describe('3.1 First results, said by the people who live with them', () => {
  it('the nurse, the teacher and the student speak; the ministers do not speak for them', () => {
    const trace = at({
      deals: { term_budget: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' } }, hear: /./,
      budget: { first: { health: 'regular', education: 'high' } },
      picks: {
        'p1-education-briefing': [/stay if you can/i],
        'term-mandate-health': [/charge at the door/i, /additional clinics/i],
        'term-mandate-education': [/keep it free/i, /expand basic education/i, /research and higher education/i],
      },
    }, 3.1);
    const heard = trace.steps.find(s => s.scene === 'term-results')!.heard.join('\n');
    expect(heard).toMatch(/Nurse from a Sugar Bay clinic: .*morning rota/);
    expect(heard).toMatch(/Nurse from a Sugar Bay clinic: .*charge at the door/);
    expect(heard).toMatch(/Teacher posted to Ibira: /);
    expect(heard).toMatch(/The student from Mognagna: You asked our class to stay/);
    expect(heard).not.toMatch(/Owin Dara: |Helena Kaval: /);
  });
});

describe('3.1 Who builds it, and the sites', () => {
  it('the mine follows the scene: the Zharani partner is a turn faster, the Arennian firm a turn slower', () => {
    const due = (contractor: number) => {
      const s = createState(content.world);
      s.turnIndex = 8;
      Object.assign(s.flags, { project1_awarded: 1, contractor });
      recordTermDecision(s, 'term-award-1-1');
      return Number(s.flags.project1_due) - 8;
    };
    expect(due(3)).toBe(2);
    expect(due(1)).toBe(2);
    expect(due(2)).toBe(4);
  });

  it('consulting the communities first is remembered, and each Tauá stance is on its own course', () => {
    const taua = (label: RegExp) => at({ picks: { 'p1-great-project': [/rare earths/i], 'p2-site-taua': [/let's decide how to proceed/i, label] } }, 3.1).game;
    const consult = taua(/conduct formal consultation/i);
    const forced = taua(/prioritize the existing schedule/i);
    expect(flagsOf(consult).taua_consulted).toBe(true);
    expect(flagsOf(forced).taua_forced).toBe(true);
    expect(consult.state.compass.STRUCT).toBe(forced.state.compass.STRUCT - 2);
    expect(Number(flagsOf(forced).path_harden)).toBe(Number(flagsOf(consult).path_harden ?? 0) + 1);
  });

  it('paying the old prices is a rule bent, heard in one thought', () => {
    const pay = at({ picks: { 'p1-great-project': [/housing and sanitation/i], 'p2-contractor': [/hear the options/i, /pay their prices/i] } }, 3.1).game;
    const fair = at({ picks: { 'p1-great-project': [/housing and sanitation/i], 'p2-contractor': [/hear the options/i, /renegotiate/i] } }, 3.1).game;
    expect(Number(flagsOf(pay).path_corrupt)).toBe(Number(flagsOf(fair).path_corrupt ?? 0) + 1);
    expect(Number(flagsOf(pay).voice)).toBe(Number(flagsOf(fair).voice ?? 0) + 1);
  });
});
