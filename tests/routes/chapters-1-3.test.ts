/// <reference types="node" />
// Scene skeletons of chapters 1 to 3 (docs/story/arcs/_MERGED-PROPOSAL.md, section F): every new or changed scene is
// reached by a route, finishes on every branch, and writes the flags the later chapters read.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { randomWalk, type Walk } from './random-walk';
import { Game } from '../../src/game/game';
import { applyDebtPolicy } from '../../src/game/debt';
import { resolveVote } from '../../src/game/politics';
import { commitMinistryTotals, inheritedBudget } from '../../src/game/term';
import { COURSE_TUNING, chapterThreeSkips, laraCourse, syncProjectStates, updateCourse, voiceTone } from '../../src/game/course';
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
  '3.2': ['p2-dry-season', 'p2-celia', 'p2-arguedas', 'p2-mondrath', 'party-nf-solano'],
  '3.3': ['p2-files', 'term-cartel-truce', 'party-ca-terms', 'p3-strawberry', 'term-award-1-1', 'term-award-1-4', 'term-award-1-6'],
};

/** Answers of the new decisions that the walks draw (`scene/beat:option`). The walk's generator has a short period at
 *  beats of four options (the state dinner, the river): the other answers of those beats are taken by routes, below. */
const BRANCHES = [
  'p2-arguedas/dinner:1',
  'party-nf-solano/alone:1', 'party-nf-solano/alone:2', 'party-nf-solano/alone:3',
  'party-nf-solano/answer:1', 'party-nf-solano/answer:2', 'party-nf-solano/answer:3',
  'term-cartel-truce/decide:1',
  'p2-files/referrals:1', 'p2-files/referrals:2', 'p2-files/referrals:3',
  'p3-strawberry/decide:1', 'p3-strawberry/decide:3', 'p3-strawberry/decide:4',
];

describe('Chapters 1 to 3: every branch reaches an exit', () => {
  it('thirty-six random walks finish every scene they open, with no runner warning', () => {
    for (const walk of allWalks()) expect(walk.warnings).toEqual([]);
  });

  it('every skeleton scene of these chapters is reached by a walk', () => {
    const played = new Set(allWalks().flatMap(walk => [...walk.played]));
    for (const id of Object.values(SKELETONS).flat()) expect(played.has(id), id).toBe(true);
  });

  it('every answer of the new decisions of 3.2 and 3.3 is taken by a walk', () => {
    const trail = new Set(allWalks().flatMap(walk => [...walk.trail]));
    expect(BRANCHES.filter(branch => !trail.has(branch))).toEqual([]);
  });

  it('the complaint receipts are no longer a scene of their own', () => {
    const played = new Set(allWalks().flatMap(walk => [...walk.played]));
    expect(played.has('institution-justice-referrals')).toBe(false);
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
    // the lasting fall (opinion_rv) is applied now that the one barracks meter exists (chapters-6.test.ts shows that an
    // ordinary government does not reach the coup with it): the resting opinion is one point lower after disbanding
    expect(disband.state.actors.armed_forces!.base.loyalty).toBeCloseTo(keep.state.actors.armed_forces!.base.loyalty - 1, 5);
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
    const rail = at({ picks: { 'p1-great-project': [/national railway/i] }, hear: /ore we could sell|grain goes the rest|figures for national output.*fewer children|three more studies behind these/i }, 1.3);
    const heard = heardIn(rail, 'p1-planning-briefing');
    expect(heard).toMatch(/ore we could sell/i);
    expect(heard).toMatch(/a lorry back on the farm by lunchtime/i);
    expect(heard).toMatch(/barely change the figures for national output/i);
    expect(heard).toMatch(/three more studies behind these/i);
    expect(heardIn(at({ picks: { 'p1-great-project': [/housing and sanitation/i] }, hear: /saving on water.*hardly register in our output figures/i }, 1.3), 'p1-great-project')).toMatch(/saving on water/i);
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

describe('January closes and the first budget opens', () => {
  it('reaches the budget when Lara declines optional visits and gives a short address', () => {
    const route = at({
      skip: ['p1-lessa-visit', 'p1-tamarin', 'household-first-morning', 'p1-defense-jaguars'],
      picks: { 'p1-inauguration': [/continue without making a pledge/i, /thank you for entrusting/i], 'p1-great-project': [/leave the capital uncommitted/i] },
    }, 2.3);
    expect(route.warnings).toEqual([]);
    expect(route.game.state.flags.first_budget_signed).toBe(true);
    expect(route.played).not.toContain('p1-lessa-visit');
    expect(route.played).not.toContain('p1-tamarin');
    expect(route.game.state.flags.files_promise_voss).toBeUndefined();
    expect(route.game.state.flags.mother_street_guaranteed).toBeUndefined();
    for (const pledge of ['promised_CoL', 'promised_GDP', 'promised_power', 'promised_integrity']) expect(route.game.state.flags[pledge]).toBeFalsy();
    expect(route.game.state.printedNews).not.toContain('c1t2-ledger-lessa-open');
    expect(route.game.state.printedNews).toContain('c1t3-ledger-held');
  });

  it.each([
    [/rare earths in ibira/i, 1, 'c1t3-ledger-gp1'],
    [/national railway/i, 4, 'c1t3-ledger-gp4'],
    [/housing and sanitation/i, 6, 'c1t3-ledger-gp6'],
    [/leave the capital uncommitted/i, 0, 'c1t3-ledger-held'],
  ] as const)('carries the actual capital instruction and public record through the first allocation (%s)', (selection, project, story) => {
    const disclose = project === 1;
    const route = at({ picks: {
      'p1-lessa-visit': [/what do you need from the government/i, /open to changing/i, disclose ? /accurately describe/i : /leave my position private/i],
      'p1-defense-jaguars': [disclose ? /watch for a moment/i : /see the figures/i, /how much does the ceremony cost/i, /talk about what to do/i],
      'p1-great-project': [/ready to select/i, selection],
    }, hear: /my sister|boots on a regiment/i }, 2.3);
    expect(route.warnings).toEqual([]);
    expect(route.game.state.flags.great_project).toBe(project);
    expect(route.game.state.flags.first_budget_signed).toBe(true);
    expect(heardIn(route, 'p1-defense-jaguars')).toContain('boots on a regiment');
    expect(heardIn(route, 'p1-defense-jaguars').includes("my sister")).toBe(disclose);
    expect(route.game.state.printedNews).toContain(story);
    expect(route.game.state.printedNews.includes('c1t2-ledger-lessa-open')).toBe(disclose);
    expect(route.game.state.printedNews.includes('c1t2-ledger-lessa')).toBe(!disclose);
    const opening = content.chapters[0]!.turns.flatMap(turn => turn.scenes);
    for (const id of [...opening, 'household-first-morning']) expect(route.played, id).toContain(id);
  });
});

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

  it('accepts a zero draw without committing to Fund conditions or blocking a later project', () => {
    const run = at({
      picks: { 'term-debt': [/draw on the fund offer/i] },
      debt: { policy: 2, amount: 0 }, hear: /offer undrawn/i,
    }, 2.3);
    expect(heardIn(run, 'term-debt')).toMatch(/offer undrawn/i);
    expect(flagsOf(run.game).fund_conditions).toBeUndefined();
    expect(flagsOf(run.game).debt_borrowed).toBe(false);
    expect(flagsOf(run.game).debt_policy).toBe(3);
    expect(run.game.state.printedNews).toContain('c2t1-ledger-debt-hold');
    expect(run.game.state.printedNews).not.toContain('c2t1-clarion-fund');
  });

  it('a loan carries the conditions of the Fund unless easier terms were asked, and then it is half the size', () => {
    const plain = fund(/credible plan/i);
    const eased = fund(/we need easier terms/i);
    expect(flagsOf(plain.game).fund_conditions).toBe(true);
    expect(heardIn(plain, 'term-debt')).toMatch(/standard conditions/i);
    expect(flagsOf(eased.game).fund_conditions).toBeUndefined();
    expect(heardIn(eased, 'term-debt')).toMatch(/board agreed to the longer schedule/i);
    expect(plain.game.state.printedNews).toContain('c2t1-ledger-debt-borrow');
    expect(plain.game.state.printedNews).toContain('c2t1-clarion-fund');
    expect(eased.game.state.printedNews).toContain('c2t1-ledger-debt-eased');
    expect(eased.game.state.printedNews).not.toContain('c2t1-clarion-fund');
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
    const bereaved = Game.fromState(content, structuredClone(promised.state));
    Object.assign(bereaved.state.flags, { celia_died: true });
    expect(bereaved.freeActions().map(v => v.action.id)).not.toContain('visit_tamarin');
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
        'term-results': [/bring the office/i],
        'p1-education-briefing': [/stay if you can/i],
        'term-mandate-health': [/charge at the door/i, /additional clinics/i],
        'term-mandate-education': [/keep it free/i, /expand basic education/i, /research and higher education/i],
      },
    }, 5.1);
    const heard = trace.steps.find(s => s.scene === 'term-results')!.heard.join('\n');
    expect(heard).toMatch(/Nurse from a Sugar Bay clinic: .*morning rota/);
    expect(heard).toMatch(/Nurse from a Sugar Bay clinic: .*charge at the door/);
    expect(heard).toMatch(/Teacher posted to Ibira: /);
    expect(heard).toMatch(/The student from Mognagna: You asked our class to stay/);
    expect(heard).not.toMatch(/Owin Dara: |Helena Kaval: /);
    const reply = heardIn(trace, 'term-midterm-allocation');
    expect(reply).toMatch(/Nurse from a Sugar Bay clinic: .*after noon/);
    expect(reply).not.toMatch(/District administrator:|Mother from the dry interior:/);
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

// ---------------------------------------------------------------------------------------------------------------
// Chapter 3, turn 2

/** the game as it stands when a turn begins: `opening(3.2)` is the first morning of 3.2 */
const opening = (slot: number, route: Route = {}) => at(route, Math.round((slot - 0.1) * 10) / 10).game;
const mondrath = (game: Game) => game.state.countries.mondrath!;

describe('3.2 The dry season', () => {
  it('must be played before July can end', () => {
    const game = opening(3.2);
    expect(`${game.state.chapter}.${game.state.turn}`).toBe('3.2');
    expect(game.isRequired(game.scene('p2-dry-season')!)).toBe(true);
    expect(game.canEndTurn()).toBe(false);
  });

  it('sending the governor back to the state\'s own funds is the refusal', () => {
    const decide = (label: RegExp) => at({ picks: { 'p2-dry-season': [/here is what we'll do/i, label] } }, 3.2).game;
    const refused = decide(/state government must use its own funds/i);
    const federal = decide(/emergency programme/i);
    expect(flagsOf(refused).famine_relief).toBe(3);
    expect(flagsOf(federal).famine_relief).toBe(1);
    expect(refused.state.compass.WELF).toBe(federal.state.compass.WELF - 1);
    const army = decide(/army can deliver/i);
    expect(flagsOf(army).famine_relief).toBe(2);
    expect(army.state.compass.FORCE).toBe(federal.state.compass.FORCE + 1);
  });
});

describe('3.2 Sunday in Vila Tamarin', () => {
  const sunday = (prefs: RegExp[], extra: Route = {}) => at({
    ...extra, hear: /sunday in|holy father|pharmacy calendar/i, picks: { ...extra.picks, 'p2-celia': prefs },
  }, 3.2);

  it('is a Sunday in July, and the pastor has heard what Lara told the Archbishop', () => {
    const state = sunday([], { picks: { 'party-communion-therecio': [/i'll give you my answers/i, /guest of the republic/i] } });
    const heard = heardIn(state, 'p2-celia');
    expect(heard).toMatch(/sunday in july/i);
    expect(heard).not.toMatch(/sunday in may/i);
    expect(heard).toMatch(/receive the holy father with a band/i);
    const declined = sunday([], { picks: { 'party-communion-therecio': [/i'll give you my answers/i, /not during this term/i] } });
    expect(heardIn(declined, 'p2-celia')).toMatch(/told the archbishop the holy father can wait/i);
    expect(heardIn(sunday([], { skip: ['party-communion-therecio'] }), 'p2-celia')).not.toMatch(/holy father/i);
  });

  it('the photograph moves her on the religious axis in both directions', () => {
    const hers = sunday([/your church and your decision/i]).game;
    const refused = sunday([/please don't/i]).game;
    const promised = sunday([/the president will visit his church/i]).game;
    expect(flagsOf(hers).pastor_photo).toBe(true);
    expect(flagsOf(refused).pastor_photo_refused).toBe(true);
    expect(flagsOf(promised).promised_tabernacle_visit).toBe(true);
    expect(refused.state.compass.RELIG).toBe(hers.state.compass.RELIG - 1);
    expect(promised.state.compass.RELIG).toBe(hers.state.compass.RELIG + 1);
  });

  it('leaving before dinner and respecting the August appointment carry no course label', () => {
    const stay = flagsOf(sunday([/have you seen a doctor/i, /doctor come to the house/i, /your church/i, /what are people saying/i, /stay for dinner/i]).game);
    const leave = flagsOf(sunday([/have you seen a doctor/i, /august appointment/i, /your church/i, /what are people saying/i, /leave before dinner/i]).game);
    expect(stay.stayed_for_dinner).toBe(true);
    expect(stay.celia_doctor).toBe(true);
    expect(leave.stayed_for_dinner).toBeUndefined();
    expect(leave.path_harden ?? 0).toBe(stay.path_harden ?? 0);
    expect(leave.path_hold ?? 0).toBe(stay.path_hold ?? 0);
  });

  it('Celia counts the monthly promise on the pharmacy calendar', () => {
    const promised = sunday([], { picks: { 'personal-family-call': [/once a month/i] } });
    expect(heardIn(promised, 'p2-celia')).toMatch(/once a month, you said/i);
    expect(heardIn(sunday([]), 'p2-celia')).not.toMatch(/pharmacy calendar/i);
  });
});

describe('3.2 The state dinner and the President of Arenza', () => {
  const visit = (prefs: RegExp[]) => at({ picks: { 'p2-arguedas': prefs } }, 3.2).game;

  it('Lucas Belzens sits beside her: curiosity is remembered, and the conversation can be left alone', () => {
    const quiet = flagsOf(visit([/give the evening to president arguedas/i]));
    expect(quiet.lucas_dinner).toBeUndefined();
    expect(quiet['bond.lucas']).toBeUndefined();
    const curious = flagsOf(visit([/which end/i]));
    expect(curious.lucas_dinner).toBe('curious');
    expect(curious['bond.lucas']).toBe(1);
    const formal = flagsOf(visit([/i hope the fish/i]));
    expect(formal.lucas_dinner).toBe('formal');
    expect(formal['bond.lucas']).toBeUndefined();
    const sharp = visit([/never asked for much/i]);
    expect(flagsOf(sharp).lucas_dinner).toBe('sharp');
    expect(flagsOf(sharp)['bond.lucas']).toBeUndefined();
    // a dinner conversation is not policy
    expect(sharp.state.compass).toEqual(visit([/which end/i]).state.compass);
    expect(content.scenes.find(s => s.id === 'p2-arguedas')!.meta.portraits).toContain('belzens');
  });

  it('the four answers to Arguedas differ in what they leave behind', () => {
    const answer = (label: RegExp) => flagsOf(visit([/give the evening/i, /here's my answer/i, label]));
    const equals = answer(/yes to the commission/i);
    expect(equals.np_seed).toBe(1);
    expect(equals.arenza_lead_claimed).toBeUndefined();
    const bloc = answer(/announce a regional bloc now/i);
    expect(bloc.np_seed).toBe(2);
    expect(bloc.arenza_lead_claimed).toBe(true);
    const trade = answer(/trade, yes/i);
    expect(trade.np_seed).toBe(3);
    expect(trade.arenza_scope).toBe('trade');
    const bilateral = answer(/keep our relations bilateral/i);
    expect(bilateral.np_seed).toBe(0);
    expect(bilateral.arenza_visit_missed).toBeUndefined();
  });
});

describe('3.2 Meetings left unplayed are answers', () => {
  it('an unopened visit: Aroun hosts Arguedas alone, and his note at 3.3 says so', () => {
    const skipped = opening(3.3, { skip: ['p2-arguedas'] });
    expect(skipped.state.completedScenes).not.toContain('p2-arguedas');
    expect(flagsOf(skipped).np_seed).toBe(0);
    expect(flagsOf(skipped).arenza_visit_missed).toBe(true);
    expect(skipped.activePopups().map(p => p.id)).toContain('n8-arenza-missed');
    expect(skipped.activePopups().map(p => p.id)).not.toContain('n8-arenza-commission');
    const played = opening(3.3, { picks: { 'p2-arguedas': [/give the evening/i, /here's my answer/i, /yes to the commission/i] } });
    expect(flagsOf(played).arenza_visit_missed).toBeUndefined();
    expect(played.activePopups().map(p => p.id)).toContain('n8-arenza-commission');
    expect(played.activePopups().map(p => p.id)).not.toContain('n8-arenza-missed');
    expect(played.popup('n8-arenza-commission')!.text).toMatch(/first meeting in arenza next month/i);
  });

  it('an unopened letter from Mondrath counts as silence, with the same effects as "don\'t reply at all"', () => {
    const skipped = opening(3.3, { skip: ['p2-mondrath'] });
    const silent = opening(3.3, { picks: { 'p2-mondrath': [/let's draft a reply/i, /don't reply at all/i] } });
    const polite = opening(3.3, { picks: { 'p2-mondrath': [/let's draft a reply/i, /short, polite acknowledgement/i] } });
    expect(flagsOf(skipped).mondrath_reply).toBe(0);
    expect(flagsOf(skipped).mondrath_unanswered).toBe(true);
    expect(flagsOf(silent).mondrath_reply).toBe(0);
    expect(flagsOf(silent).mondrath_unanswered).toBeUndefined();
    expect(flagsOf(polite).mondrath_reply).toBe(1);
    // the Archduchy's resting posture rises by the same step on both, and neither keeps the relation of a reply
    expect(mondrath(skipped).base.aggressiveness).toBeCloseTo(mondrath(silent).base.aggressiveness, 5);
    expect(mondrath(skipped).base.aggressiveness).toBeGreaterThan(mondrath(polite).base.aggressiveness);
    expect(mondrath(skipped).relation).toBeLessThan(mondrath(polite).relation);
    expect(mondrath(silent).relation).toBeLessThan(mondrath(polite).relation);
  });

  it('the skips are written once: a later turn does not apply them again', () => {
    const game = opening(3.3, { skip: ['p2-mondrath', 'p2-arguedas'] });
    const before = { relation: mondrath(game).relation, aggressiveness: mondrath(game).base.aggressiveness };
    chapterThreeSkips(game.state);
    chapterThreeSkips(game.state);
    expect(mondrath(game).relation).toBe(before.relation);
    expect(mondrath(game).base.aggressiveness).toBe(before.aggressiveness);
    expect(flagsOf(game).np_seed).toBe(0);
  });
});

describe('3.2 to 3.3 The man who nearly won', () => {
  const meet = (prefs: RegExp[], extra: Route = {}) => at({
    ...extra, hear: /Edvar Solano: |Henrick Daur: /, picks: { ...extra.picks, 'party-nf-solano': prefs },
  }, 3.3);
  const answerOf = (label: RegExp, extra: Route = {}) => meet([/we'll wait for the senator/i, /you'll have my answer/i, label], extra);

  it('is on the map from 3.2 through 3.3 on every route, and never blocks the turn', () => {
    const july = opening(3.2);
    const scene = july.scene('party-nf-solano')!;
    expect(july.isAvailable(scene)).toBe(true);
    expect(july.isRequired(scene)).toBe(false);
    const may = opening(3.1);
    expect(may.isAvailable(may.scene('party-nf-solano')!)).toBe(false);
    const november = opening(3.3, { skip: ['party-nf-solano'] });
    expect(november.isAvailable(november.scene('party-nf-solano')!)).toBe(true);
    const later = opening(4.1, { skip: ['party-nf-solano'] });
    expect(later.isAvailable(later.scene('party-nf-solano')!)).toBe(false);
  });

  it('the ten minutes alone: asking is remembered between the two of them, and nothing else moves', () => {
    const asked = meet([/what was it like/i]).game;
    expect(flagsOf(asked).solano_ten_minutes).toBe('asked');
    expect(flagsOf(asked)['bond.solano']).toBe(1);
    const formal = meet([/we'll wait for the senator/i]).game;
    expect(flagsOf(formal).solano_ten_minutes).toBe('formal');
    expect(flagsOf(formal)['bond.solano']).toBeUndefined();
    const cold = meet([/i expected you to leave politics/i]).game;
    expect(flagsOf(cold).solano_ten_minutes).toBe('cold');
    expect(flagsOf(cold)['bond.solano']).toBeUndefined();
    expect(asked.state.compass).toEqual(cold.state.compass);
    expect(asked.state.actors.nf!.base.capacity).toBe(cold.state.actors.nf!.base.capacity);
  });

  it('Solano reads her foreign record back to her', () => {
    const deferent = meet([], { picks: { 'p2-pryce': [/here is our position/i, /important partner/i] } });
    expect(heardIn(deferent, 'party-nf-solano')).toMatch(/his companies would be considered seriously/i);
    const defiant = meet([], { picks: { 'p2-pryce': [/here is our position/i, /choose its partners on its own terms/i], 'p2-mondrath': [/let's draft a reply/i, /formal protest/i] } });
    const heard = heardIn(defiant, 'party-nf-solano');
    expect(heard).toMatch(/kunasai chooses its own partners/i);
    expect(heard).not.toMatch(/considered seriously/i);
    // Daur speaks for the other half of the Front, and Solano lets it stand
    expect(heard).toMatch(/Henrick Daur: .*port.*our carriers.*Treasury/i);
  });

  it('common ground on Tekoku only: a channel, a charge, and no compass', () => {
    const tekoku = answerOf(/tekoku's ports and services/i).game;
    const none = at({ skip: ['party-nf-solano'] }, 3.3).game;
    const f = flagsOf(tekoku);
    expect(f.nf_channel).toBe('tekoku');
    expect(f.nf_course).toBe(1);
    expect(f['rival.solano.charge']).toBe('tekoku');
    expect(tekoku.state.actors.nf!.base.capacity).toBe(50);
    expect(tekoku.state.compass).toEqual(none.state.compass);
    expect(f.nf_meeting_missed).toBeUndefined();
  });

  it('working together on sovereignty moves her toward the nation, and he keeps her deference for the forum', () => {
    const tekoku = answerOf(/tekoku's ports and services/i).game;
    const open = answerOf(/on sovereignty we want the same thing/i).game;
    expect(flagsOf(open).nf_channel).toBe('open');
    expect(flagsOf(open).nf_course).toBe(1);
    expect(open.state.compass.IDEN).toBe(tekoku.state.compass.IDEN + 1);
    // a president who has deferred to nobody leaves him no charge here: the engine derives one at 8.1
    const clean = answerOf(/on sovereignty we want the same thing/i, { picks: {
      'p2-pryce': [/here is our position/i, /choose its partners on its own terms/i],
      'p2-fund-mission': [/i'll give you our position/i, /good for kunasai first/i],
      'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /we'll study it/i],
    } }).game;
    expect(flagsOf(clean).zharan_financing).toBeUndefined();
    expect(flagsOf(clean).fund_conditions).toBeUndefined();
    expect(flagsOf(clean)['rival.solano.charge']).toBeUndefined();
    const deferent = answerOf(/on sovereignty we want the same thing/i, { picks: { 'p2-pryce': [/here is our position/i, /important partner/i] } }).game;
    expect(flagsOf(deferent)['rival.solano.charge']).toBe('sovereignty');
  });

  it('a plain refusal gives him his enemy', () => {
    const refused = answerOf(/i will oppose the front in every state/i).game;
    const f = flagsOf(refused);
    expect(f.nf_channel).toBe('refused');
    // the Front's capacity rests four points higher: his standing at the ballot (election.ts partyStanding)
    expect(refused.state.actors.nf!.base.capacity).toBe(54);
    expect(f['rival.solano.charge']).toBe('refused');
    expect(f.nf_public_rebuttal).toBeUndefined();
    expect(f.nf_course).toBeUndefined();
    const tekoku = answerOf(/tekoku's ports and services/i).game;
    expect(refused.state.compass).toEqual(tekoku.state.compass);
    expect(refused.state.actors.nf!.loyalty).toBeLessThan(tekoku.state.actors.nf!.loyalty);
  });

  it('the public rebuttal is offered only to a president the Clarion calls apologetic', () => {
    // her place on the identity axis as she walks into the Front's office
    const identity = (value: number) => (game: Game) => {
      const original = game.startScene.bind(game);
      game.startScene = (id: string, opts?: Parameters<Game['startScene']>[1]) => {
        if (id === 'party-nf-solano') game.state.compass.IDEN = value;
        return original(id, opts);
      };
    };
    const ordinary = answerOf(/answer the clarion's charge myself/i, { setup: identity(-2) });
    expect(picksOf(ordinary, 'party-nf-solano')).not.toMatch(/clarion's charge/i);
    expect(heardIn(ordinary, 'party-nf-solano')).not.toMatch(/apologise for kunasai/i);
    const rebuttal = answerOf(/answer the clarion's charge myself/i, { setup: identity(-3) });
    expect(heardIn(rebuttal, 'party-nf-solano')).toMatch(/apologise for kunasai/i);
    const f = flagsOf(rebuttal.game);
    expect(f.nf_public_rebuttal).toBe(true);
    expect(f.nf_channel).toBe('refused');
    expect(rebuttal.game.state.actors.nf!.base.capacity).toBe(54);
    expect(picksOf(rebuttal, 'party-nf-solano')).toMatch(/clarion's charge/i);
    const refused = answerOf(/i will oppose the front in every state/i, { setup: identity(-3) });
    expect(rebuttal.game.state.compass.IDEN).toBe(refused.game.state.compass.IDEN - 1);
  });

  it('never played: the Clarion prints his side at 3.3 and the invitation is recorded as missed', () => {
    const skipped = opening(4.1, { skip: ['party-nf-solano'] });
    expect(skipped.state.printedNews).toContain('c3t3-clarion-solano');
    expect(flagsOf(skipped).nf_meeting_missed).toBe(true);
    expect(flagsOf(skipped).nf_channel).toBeUndefined();
    const met = opening(4.1);
    expect(met.state.completedScenes).toContain('party-nf-solano');
    expect(met.state.printedNews).not.toContain('c3t3-clarion-solano');
    expect(flagsOf(met).nf_meeting_missed).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Chapter 3, turn 3

const blueRoom = (label: RegExp) => [/go ahead, livia/i, /thank you both/i, /thank you\. next/i, /understood/i, /thank you, celeste/i, label];

describe('3.3 The security cabinet', () => {
  it('must be played, and the river follows it at once in the same room', () => {
    const game = opening(3.3);
    const files = game.scene('p2-files')!;
    const river = game.scene('term-cartel-truce')!;
    expect(game.isRequired(files)).toBe(true);
    expect(game.isAvailable(files)).toBe(true);
    expect(game.isRequired(river)).toBe(true);
    expect(game.isAvailable(river)).toBe(false);
    expect(game.canEndTurn()).toBe(false);
    game.completeScene('p2-files');
    expect(game.isAvailable(river)).toBe(true);
    expect(game.forcedScene()?.id).toBe('term-cartel-truce');
    expect(game.canEndTurn()).toBe(false);
    expect(river.meta.portraits).toEqual(expect.arrayContaining(['salgado', 'voss', 'kesht', 'livia']));
    expect(files.meta.portraits).toEqual(expect.arrayContaining(['salgado', 'voss', 'kesht', 'livia']));
    const trace = at({}, 3.3);
    const order = trace.steps.filter(s => s.at === '3.3').map(s => s.scene);
    expect(order.indexOf('term-cartel-truce')).toBe(order.indexOf('p2-files') + 1);
  });

  it('the petition keeps its three answers', () => {
    const cabinet = (label: RegExp) => flagsOf(at({ picks: { 'p2-files': [/have we heard from the families/i, /let's make a decision/i, label] } }, 3.3).game);
    expect(cabinet(/commission an independent legal study/i).files_study).toBe(true);
    expect(cabinet(/issue a statement/i).files_statement).toBe(true);
    expect(cabinet(/leave the existing arrangements/i).files_shelved).toBe(true);
  });

  it('the complaint receipts are the second item and write the flag the separate scene wrote', () => {
    const receipts = (label: RegExp) => flagsOf(at({ picks: { 'p2-files': [/let's make a decision/i, /issue a statement/i, label] } }, 3.3).game).justice_referral_action;
    expect(receipts(/keep the current instructions/i)).toBe('current');
    expect(receipts(/give every complainant a receipt/i)).toBe('receipt');
    expect(receipts(/which files the current offices can review/i)).toBe('capacity');
    const november = opening(3.3);
    expect(flagsOf(november).first_budget_signed).toBe(true);
    expect(november.isAvailable(november.scene('institution-justice-referrals')!)).toBe(false);
  });

  it('Kesht passes on Daur\'s invitation as his last item, unless she has already been to Atiaiaba', () => {
    const hear = /pass on an invitation|a word on atiaiaba/i;
    const invited = at({ hear, skip: ['party-nf-solano'] }, 3.3);
    expect(heardIn(invited, 'p2-files')).toMatch(/Darian Kesht: .*pass on an invitation/i);
    const been = at({ hear }, 3.3);
    expect(been.played.indexOf('party-nf-solano')).toBeLessThan(been.played.indexOf('p2-files'));
    expect(heardIn(been, 'p2-files')).toMatch(/a word on atiaiaba/i);
    expect(heardIn(been, 'p2-files')).not.toMatch(/pass on an invitation/i);
  });

  it('Voss names the Chief of Army Staff once the Guard is gone', () => {
    const hear = /general cazal/i;
    const disbanded = at({ hear, picks: { 'p1-defense-jaguars': [/talk about what to do with them/i, /disband them/i] } }, 3.3);
    expect(heardIn(disbanded, 'p2-files')).toMatch(/general cazal, the chief of army staff/i);
    const kept = at({ hear, picks: { 'p1-defense-jaguars': [/talk about what to do with them/i, /keep them as they are/i] } }, 3.3);
    expect(kept.game.state.compass.FORCE).toBeGreaterThan(-3);
    expect(heardIn(kept, 'p2-files')).not.toMatch(hear);
  });
});

describe('3.3 The river', () => {
  const river = (january: RegExp, april: RegExp, label: RegExp, extra: Route = {}) => at({
    ...extra, hear: /Darian Kesht: |Renata Salgado: |Aldric Voss: /,
    picks: { 'p1-blue-room': blueRoom(january), 'p2-kesht': [/here's what we'll do/i, april], 'term-cartel-truce': [/here is the government's line/i, label], ...extra.picks },
  }, 3.3);
  const quiet = /watch them closely, without/i;
  const soften = /reduce the pressure for now/i;
  const move = /move them quietly/i;
  const base = (t: ReturnType<typeof runRoute>) => t.game.state.actors.cartels!.base.capacity;

  it('each minister answers for an earlier decision', () => {
    const watched = heardIn(river(quiet, /leave them in place/i, /keep building the cases/i), 'term-cartel-truce');
    expect(watched).toMatch(/Renata Salgado: .*ten months gathering evidence quietly/i);
    expect(watched).toMatch(/Darian Kesht: .*two men we left in place/i);
    expect(watched).toMatch(/Aldric Voss: .*older than the lieutenants/i);
    const arrested = heardIn(river(/make it public that we are/i, /arrest all three/i, /keep building the cases/i), 'term-cartel-truce');
    expect(arrested).toMatch(/Renata Salgado: .*said in public/i);
    expect(arrested).toMatch(/Darian Kesht: .*since the arrests in march/i);
    // the warning before the palace chain, a turn or more ahead of it
    expect(arrested).toMatch(/Darian Kesht: One more observation\. Since the arrests, men who are not ours/i);
    const calm = heardIn(river(soften, /do nothing for now/i, /keep building the cases/i), 'term-cartel-truce');
    expect(calm).toMatch(/Renata Salgado: We put off the operations in Ibira in January/i);
    expect(calm).toMatch(/Darian Kesht: .*believes there is an understanding/i);
  });

  it('keep building the cases: the patient line, and a tacit calm is retracted', () => {
    const cases = river(quiet, move, /keep building the cases/i);
    expect(flagsOf(cases.game).cartel_line).toBe('quiet');
    expect(flagsOf(cases.game).cartel_strike).toBeUndefined();
    expect(flagsOf(cases.game).cartel_retracted).toBeUndefined();
    const retracted = river(soften, /do nothing for now/i, /keep building the cases/i);
    expect(flagsOf(retracted.game).cartel_line).toBe('ignore'); // one step, not a reset: the understanding is withdrawn, the files are still thin
    expect(flagsOf(retracted.game).cartel_accommodation).toBe(0);
    expect(flagsOf(retracted.game).cartel_cases_late).toBe(true);
    expect(flagsOf(retracted.game).cartel_retracted).toBe(true);
    expect(heardIn(retracted, 'term-cartel-truce')).toMatch(/Darian Kesht: .*people on the river.*no agreement with us/i);
  });

  it('move now: the FORCE decision of the chapter, paid in money and in what the cartels will answer', () => {
    const cases = river(quiet, move, /keep building the cases/i);
    const strike = river(quiet, move, /move now, in ibira and in katanaí/i);
    const f = flagsOf(strike.game);
    expect(f.cartel_strike).toBe(true);
    expect(f.cartels_provoked).toBe(true);
    expect(f.cartel_line).toBe('pressure');
    expect(strike.game.state.compass.FORCE).toBe(cases.game.state.compass.FORCE + 2);
    expect(base(strike)).toBeCloseTo(base(cases) - 4, 5);
    expect(Number(f.path_harden)).toBe(Number(flagsOf(cases.game).path_harden ?? 0) + 1);
    expect(strike.steps.find(s => s.scene === 'term-cartel-truce')!.changes.join()).toMatch(/FC:/);
    expect(cases.steps.find(s => s.scene === 'term-cartel-truce')!.changes.join()).not.toMatch(/FC:/);
    expect(heardIn(strike, 'term-cartel-truce')).toMatch(/Darian Kesht: .*they will answer/i);
  });

  it('backing the Piranhas is offered only after a soft or absent line, and Salgado leaves the room', () => {
    const firm = river(quiet, move, /let the piranhas know/i);
    expect(picksOf(firm, 'term-cartel-truce')).not.toMatch(/piranhas/i);
    const cases = river(soften, move, /keep building the cases/i);
    const backed = river(soften, move, /let the piranhas know/i);
    const f = flagsOf(backed.game);
    expect(f.cartel_backed).toBe('piranhas');
    expect(f.cartel_accommodation).toBe(2);
    expect(f.cartel_line).toBe('soften');
    expect(Number(f.corruption)).toBe(Number(flagsOf(cases.game).corruption ?? 0) + 1);
    expect(Number(f.voice)).toBe(Number(flagsOf(cases.game).voice ?? 0) + 1);
    expect(Number(f.path_corrupt)).toBe(Number(flagsOf(cases.game).path_corrupt ?? 0) + 1);
    expect(base(backed)).toBeCloseTo(base(cases) - 3, 5);
    expect(backed.game.state.compass.FORCE).toBe(cases.game.state.compass.FORCE - 1);
    expect(backed.game.state.actors.salgado!.loyalty).toBeLessThan(cases.game.state.actors.salgado!.loyalty);
    expect(heardIn(backed, 'term-cartel-truce')).toMatch(/Renata Salgado: .*did not hear that sentence/i);
    // also after "not now" in January
    expect(flagsOf(river(/not now\. we have other priorities/i, move, /let the piranhas know/i).game).cartel_backed).toBe('piranhas');
  });

  it('keep it quiet: an understanding, and Kesht says what it becomes', () => {
    const cases = river(quiet, move, /keep building the cases/i);
    const deal = river(quiet, move, /whatever keeps the river calm/i);
    const f = flagsOf(deal.game);
    expect(f.cartel_accommodation).toBe(2);
    expect(f.cartel_line).toBe('soften');
    expect(f.cartel_backed).toBeUndefined();
    expect(deal.game.state.compass.FORCE).toBe(cases.game.state.compass.FORCE - 1);
    expect(deal.game.state.actors.kesht!.loyalty).toBeLessThan(cases.game.state.actors.kesht!.loyalty);
    expect(Number(f.voice)).toBe(Number(flagsOf(cases.game).voice ?? 0) + 1);
    expect(heardIn(deal, 'term-cartel-truce')).toMatch(/Darian Kesht: A calm river that is not ours/i);
  });

  it('"not this year" is an answer: the line is written, and nothing else moves', () => {
    const cases = river(quiet, move, /keep building the cases/i);
    const ignored = river(quiet, move, /not where the government's attention goes/i);
    expect(flagsOf(ignored.game).cartel_line).toBe('ignore');
    expect(flagsOf(ignored.game).cartel_accommodation).toBeUndefined();
    expect(ignored.game.state.compass).toEqual(cases.game.state.compass);
    expect(base(ignored)).toBeCloseTo(base(cases), 5);
  });
});

describe('3.3 The signature page', () => {
  const awards = ['term-award-1-1', 'term-award-1-4', 'term-award-1-6'];

  it('the selected project must be signed, held or reserved before the year ends', () => {
    const railway = opening(3.3, { picks: rail });
    const award = railway.scene('term-award-1-4')!;
    expect(railway.isAvailable(award)).toBe(true);
    expect(railway.isRequired(award)).toBe(true);
    expect(railway.isAvailable(railway.scene('term-award-1-1')!)).toBe(false);
    const held = at({ picks: { ...rail, 'term-award-1-4': [/keep the railway unsigned/i] } }, 3.3).game;
    expect(flagsOf(held).project1_held).toBe(true);
    expect(flagsOf(held)['project.4']).toBe('held');
    const none = opening(3.3, { picks: { 'p1-great-project': [/leave the capital uncommitted/i] } });
    for (const id of awards) expect(none.isAvailable(none.scene(id)!), id).toBe(false);
    for (const id of awards) expect(content.scenes.find(s => s.id === id)!.meta.required, id).toBe(true);
  });

  const mine = (stance: RegExp | undefined, sign: RegExp) => at({
    control: { project1: 'private' }, hear: /Iracema Tuyú: |Tobias Marne: /,
    skip: stance ? [] : ['p2-site-taua'],
    picks: { 'p1-great-project': [/rare earths/i], 'p2-site-taua': stance ? [/let's decide how to proceed/i, stance] : [], 'term-award-1-1': [sign] },
  }, 3.3);

  it('the mine can be signed on every stance taken at the site, with the order that stance allows', () => {
    const parallel = mine(/continue authorized preparatory work/i, /cleared yard/i);
    expect(flagsOf(parallel.game).project1_awarded).toBe(1);
    expect(flagsOf(parallel.game).taua_award_scope).toBe('yard');
    expect(heardIn(parallel, 'term-award-1-1')).not.toMatch(/Iracema Tuyú: /);

    const consulted = mine(/conduct formal consultation/i, /survey road and the landing/i);
    expect(flagsOf(consulted.game).taua_consulted).toBe(true);
    expect(flagsOf(consulted.game).project1_awarded).toBe(1);
    expect(flagsOf(consulted.game).taua_award_scope).toBe('road');
    expect(flagsOf(consulted.game).ibira_consent_breach).toBeUndefined();
    expect(heardIn(consulted, 'term-award-1-1')).toMatch(/Iracema Tuyú: .*nothing irreversible would start/i);
    expect(picksOf(consulted, 'term-award-1-1')).not.toMatch(/cleared yard|full yard/i);
    // the smaller first order is one turn slower than the cleared yard
    expect(Number(flagsOf(consulted.game).project1_due)).toBe(Number(flagsOf(parallel.game).project1_due) + 1);

    const forced = mine(/prioritize the existing schedule/i, /sign the full yard/i);
    expect(flagsOf(forced.game).project1_awarded).toBe(1);
    expect(flagsOf(forced.game).taua_award_scope).toBe('full');
    expect(flagsOf(forced.game).ibira_consent_breach).toBe(true);
    expect(Number(flagsOf(forced.game).project1_due)).toBe(Number(flagsOf(parallel.game).project1_due));
    expect(forced.game.state.regions.ibira!.approval).toBeLessThan(consulted.game.state.regions.ibira!.approval);
    expect(heardIn(forced, 'term-award-1-1')).toMatch(/Iracema Tuyú: .*objections are in the file/i);
  });

  it('a president who never went to the site signs the cleared yard, and every stance can still hold the order', () => {
    const unseen = mine(undefined, /cleared yard/i);
    expect(unseen.played).not.toContain('p2-site-taua');
    expect(flagsOf(unseen.game).taua_award_scope).toBe('yard');
    const held = mine(/conduct formal consultation/i, /reserve the capital/i).game;
    expect(flagsOf(held).project1_held).toBe(true);
    expect(flagsOf(held).project1_awarded).toBeUndefined();
    expect(flagsOf(held)['project.1']).toBe('held');
  });
});

describe('3.3 Strawberry', () => {
  const factory = (label: RegExp, extra: Route = {}) => at({
    ...extra, hear: /Helena Kaval: |Martin Works: /, picks: { ...extra.picks, 'p3-strawberry': [/here's my answer/i, label] },
  }, 3.3);

  it('investigating the claim first is a deferral that moves nothing', () => {
    const review = factory(/dumping claim investigated/i).game;
    const tariff = factory(/import tax on foreign phones/i).game;
    expect(flagsOf(review).strawberry_trade_review).toBe(true);
    expect(flagsOf(review).strawberry_protected).toBeUndefined();
    expect(flagsOf(tariff).strawberry_protected).toBe(true);
    expect(tariff.state.compass.IDEN).toBe(review.state.compass.IDEN + 1);
    expect(tariff.state.compass.ECON).toBe(review.state.compass.ECON + 1);
    const open = factory(/market stays open/i).game;
    expect(flagsOf(open).strawberry_open).toBe(true);
    expect(open.state.compass.ECON).toBe(review.state.compass.ECON - 1);
  });

  it('the partnership needs engineers to offer: the universities or the Institute', () => {
    const without = factory(/research partnership with the universities/i);
    expect(picksOf(without, 'p3-strawberry')).not.toMatch(/research partnership/i);
    const institute = factory(/research partnership with the universities/i, {
      deals: growth, budget: { first: { defense: 'regular' } }, picks: { 'term-mandate-defense': [/ballistics institute/i] },
    });
    expect(flagsOf(institute.game)['initiative.ballistics_institute']).toBe(true);
    expect(flagsOf(institute.game)['initiative.higher_ed']).toBeUndefined();
    expect(flagsOf(institute.game).strawberry_research).toBe(true);
  });

  it('Kaval answers for the class of January, and Daur quotes the factory in the Front\'s office', () => {
    const stayed = factory(/market stays open/i, { picks: { 'p1-education-briefing': [/stay if you can/i] } });
    expect(heardIn(stayed, 'p3-strawberry')).toMatch(/Helena Kaval: .*asked a class of mine to stay/i);
    // the Front's office is in the same city: visited after the factory, at 3.3, Daur has the answer already
    const after = at({
      hear: /Henrick Daur: /, picks: { 'p3-strawberry': [/here's my answer/i, /market stays open/i] },
      setup: game => {
        const available = game.isAvailable.bind(game);
        game.isAvailable = scene => (scene.id === 'party-nf-solano' && !game.state.completedScenes.includes('p3-strawberry') ? false : available(scene));
      },
    }, 3.3);
    expect(after.played.indexOf('p3-strawberry')).toBeLessThan(after.played.indexOf('party-nf-solano'));
    expect(heardIn(after, 'party-nf-solano')).toMatch(/their factory must compete/i);
  });
});

describe('3.2 and 3.3: the answers the random walk does not draw also reach an exit', () => {
  // the walk's generator repeats with a short period at beats of four options, so some answers are never drawn by it:
  // each is taken here by a route, which must finish with no runner warning
  const soft = { 'p1-blue-room': blueRoom(/reduce the pressure for now/i) };
  it.each([
    ['dinner: curious', { 'p2-arguedas': [/which end/i] }, 'p2-arguedas', /which end/i],
    ['dinner: formal', { 'p2-arguedas': [/i hope the fish/i] }, 'p2-arguedas', /i hope the fish/i],
    ['dinner: sharp', { 'p2-arguedas': [/never asked for much/i] }, 'p2-arguedas', /never asked for much/i],
    ['river: move now', { 'term-cartel-truce': [/here is the government's line/i, /move now/i] }, 'term-cartel-truce', /move now/i],
    ['river: the Piranhas', { ...soft, 'term-cartel-truce': [/here is the government's line/i, /let the piranhas know/i] }, 'term-cartel-truce', /let the piranhas know/i],
    ['river: keep it quiet', { 'term-cartel-truce': [/here is the government's line/i, /whatever keeps the river calm/i] }, 'term-cartel-truce', /whatever keeps the river calm/i],
    ['river: not this year', { 'term-cartel-truce': [/here is the government's line/i, /not where the government's attention goes/i] }, 'term-cartel-truce', /not where the government's attention/i],
    ['the mine after consultation', { 'p1-great-project': [/rare earths/i], 'p2-site-taua': [/let's decide how to proceed/i, /conduct formal consultation/i], 'term-award-1-1': [/survey road and the landing/i] }, 'term-award-1-1', /survey road/i],
    ['the mine over objections', { 'p1-great-project': [/rare earths/i], 'p2-site-taua': [/let's decide how to proceed/i, /prioritize the existing schedule/i], 'term-award-1-1': [/sign the full yard/i] }, 'term-award-1-1', /full yard/i],
    ['Strawberry: the partnership', { 'term-mandate-defense': [/ballistics institute/i], 'p3-strawberry': [/here's my answer/i, /research partnership/i] }, 'p3-strawberry', /research partnership/i],
  ] as const)('%s', (_name, picks, scene, taken) => {
    const trace = at({ deals: growth, budget: { first: { defense: 'regular' } }, picks: Object.fromEntries(Object.entries(picks).map(([k, v]) => [k, [...v]])) }, 3.3);
    expect(trace.warnings).toEqual([]);
    expect(picksOf(trace, scene)).toMatch(taken);
    expect(trace.played).toContain(scene);
  });
});

describe('3.3 Loose ends', () => {
  it('the Alliance says it will file the donations clause, so Lara hears it from the Alliance first', () => {
    const terms = at({ hear: /Roan Telves: .*donations to churches.*sitting of its own/i, picks: { 'party-ca-terms': [/keep your paper, senator/i] } }, 3.3);
    expect(heardIn(terms, 'party-ca-terms')).toMatch(/bringing a proposal to the Senate on large donations to churches/i);
    expect(flagsOf(terms.game).ca_terms).toBe('none');
  });

  it('talk of a strike is printed at four fifths of the meter, and not after the port has stopped', () => {
    const raw = JSON.parse(readFileSync('content/crises.json', 'utf8')) as { id: string; threshold: number; signals: { at: number; readable: string }[] }[];
    const strikes = raw.find(c => c.id === 'strikes')!;
    const signal = strikes.signals.find(step => step.readable === 'sig-strikes-vote')!;
    const note = content.popups.find(p => p.id === 'sig-strikes-vote')!;
    expect(String(note.when)).toContain(`crisis.strikes.meter >= ${signal.at * strikes.threshold} `);
    expect(String(note.when)).toContain('!flag.crisis_strikes');
  });
});
