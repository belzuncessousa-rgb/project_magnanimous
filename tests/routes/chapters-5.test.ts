/// <reference types="node" />
// Scene skeletons of chapter 5, "What will you build or sell for the long run?" (docs/story/arcs/_MERGED-PROPOSAL.md,
// section 2 "Chapter 5" as amended by draft 2), and the four crises that may first fire at the 5.1 turn end with
// their scenes: every new or changed scene is reached, finishes on every branch, and writes the flags later chapters
// read; each crisis is reachable and avoidable; an ordinary quiet government meets none of them.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { randomWalk, type Walk } from './random-walk';
import { Game } from '../../src/game/game';
import { applyDebtPolicy } from '../../src/game/debt';
import { projectVote, resolveVote } from '../../src/game/politics';
import { allocationRefusal, allocationRefusalText, commitMinistryTotals, inheritedBudget } from '../../src/game/term';
import { crisisPressure } from '../../src/core/crisis';
import { interestRate } from '../../src/core/turn';
import { TUNING } from '../../src/core/tuning';
import { projectPrice } from '../../src/core/control';
import { exportTurn } from '../../src/game/exports';
import { SECURITY_TUNING, exportYieldFactor, recordPalaceAttempt, securityTurn, survivalCounter } from '../../src/game/security';
import { CHAPTER_FIVE_TUNING, bondRate, chapterFiveSkips, finishChapterFive, prepareChapterFive } from '../../src/game/chapter-five';
import { fundConditionsBlock } from '../../src/game/fund';
import type { FlagValue } from '../../src/core/types';

type Flags = Record<string, FlagValue>;
interface Fixture { flags?: Flags; done?: string[]; setup?: (game: Game) => void }

/** A game placed at a slot of the calendar with money and influence in hand and the given facts already true. */
function at(chapter: number, turn: number, fixture: Fixture = {}): Game {
  const game = Game.newGame(content);
  const s = game.state;
  s.chapter = chapter; s.turn = turn; s.turnIndex = (chapter - 1) * 3 + turn;
  Object.assign(s.resources, { FC: 300, IPI: 6, EPI: 6, PT: 6 });
  Object.assign(s.flags, { tutorial_done: true, personal_balance: 6 }, fixture.flags);
  for (const id of fixture.done ?? []) if (!s.completedScenes.includes(id)) s.completedScenes.push(id);
  fixture.setup?.(game);
  return game;
}

/** Play one scene to its end. `prefer` picks by label in order; otherwise the seeded generator picks. Returns the
 *  choices taken as `beat:n`. Screens are answered the way the harness answers them. */
function play(game: Game, id: string, opts: { prefer?: RegExp[]; seed?: number; draw?: number } = {}): string[] {
  const prefer = [...(opts.prefer ?? [])];
  // a small well-mixed generator (mulberry32): the walk's own generator alternates in its low bits
  let k = ((opts.seed ?? 0) + 1) * 0x9e3779b9;
  const pick = (n: number) => {
    k = (k + 0x6d2b79f5) | 0;
    let t = Math.imul(k ^ (k >>> 15), 1 | k);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return Math.floor(((t ^ (t >>> 14)) >>> 0) / 4294967296 * n);
  };
  const runner = game.startScene(id);
  for (let step = 0; step < 4000; step++) {
    const item = runner.next();
    if (item.type === 'end') {
      expect(runner.warnings, id).toEqual([]);
      game.completeScene(id, item.nextScene);
      return [...runner.trail];
    }
    if (item.type === 'choices') {
      const options = item.options.filter(o => o.affordable && !o.locked);
      expect(options.length, `${id}: an option can be taken at ${runner.currentBeat}`).toBeGreaterThan(0);
      let chosen = undefined as (typeof options)[number] | undefined;
      for (let i = 0; i < prefer.length && !chosen; i++) {
        chosen = options.find(o => prefer[i]!.test(o.choice.label));
        if (chosen) prefer.splice(i, 1);
      }
      if (!chosen && opts.seed === undefined) chosen = options.find(o => /finish|enough|leave|return|continue|keep|ready|close/i.test(o.choice.label)) ?? options[0];
      runner.choose((chosen ?? options[pick(options.length)]!).index);
    } else if (item.type === 'ui') {
      if (item.action === 'vote') {
        const bill = content.bills.find(b => b.id === item.arg);
        expect(bill, String(item.arg)).toBeDefined();
        // a fixture can state that the floor refuses the text
        if (game.state.flags['fixture.vote_fails']) game.state.flags['vote.' + bill!.id] = 'failed';
        else resolveVote(game.state, bill!, {});
      } else if (item.arg === 'debt') {
        const preset = Number(game.state.flags.debt_policy);
        applyDebtPolicy(game.state, preset === 1 || preset === 2 ? preset : 3, preset === 2 ? (opts.draw ?? 40) : 10, 12);
      } else if (item.arg === 'budget-final') {
        const choices = inheritedBudget(content);
        for (const m of content.ministries) { const t = game.state.flags['budget.' + m.id]; if (typeof t === 'string') choices[m.id] = { tier: t as 'low' }; }
        commitMinistryTotals(game.state, content, choices, true);
      }
    }
  }
  throw new Error(`${id} did not finish (at ${runner.currentBeat})`);
}

/** Every numbered option of a scene, as `beat:n`. */
function optionsOf(id: string): string[] {
  const scene = content.scenes.find(s => s.id === id);
  expect(scene, id).toBeDefined();
  return scene!.beats.flatMap(beat => beat.steps.flatMap(step => (step.type === 'choices' ? step.choices.map(c => `${beat.id}:${c.n}`) : [])));
}

const meter = (game: Game, id: string) => crisisPressure(game.state, content.crises.find(c => c.id === id)!);
const threshold = (id: string) => content.crises.find(c => c.id === id)!.threshold;
const fired = (game: Game, id: string) => game.state.flags['crisis_' + id] === true;

// ---------------------------------------------------------------------------------------------------------------
// Every option of every scene of this pass is taken on some route, and every playthrough reaches the end.

/** Where each scene is played from, and the facts that open its faces. */
const FIXTURES: Record<string, { slot: [number, number]; cases: Fixture[] }> = {
  'term-cartel-war': { slot: [5, 2], cases: [
    { flags: { informants: 1, cartel_strike: true, 'security_coop.federation': 'full' } },
    { flags: { cartels_watch_loud: true, informants: 2 } },
  ] },
  'term-cartel-dominance': { slot: [5, 2], cases: [
    { flags: { 'budget.defense': 'regular', cartel_accommodation: 2, 'initiative.anticorruption': true, ibira_river_service: 'policing', cartel_toll: true }, done: ['term-dry-river'] },
    { flags: { 'budget.defense': 'low', cartel_line: 'ignore', 'security_coop.federation': 'limited' } },
  ] },
  'term-nf-rally': { slot: [5, 2], cases: [
    { flags: { pec_passed: true, 'bond.solano': 2, nf_channel: 'refused', submission_degree: 4, veldra_name_effective: true, 'constitution.representation': 'population' } },
    { flags: { nf_channel: 'open', nf_meeting_missed: true } },
  ] },
  'term-crisis-vigil': { slot: [5, 2], cases: [
    { flags: { holy_visit: 'state', 'vote.church_donations': 'passed' } },
    { flags: { 'initiative.basic_education': true, communion_kitchens: 'offered' } },
  ] },
  'term-palace-incident': { slot: [5, 2], cases: [{ flags: { jaguars_defunded: true } }, { flags: { protection_reinforced: true } }] },
  'term-palace-return': { slot: [6, 2], cases: [
    { flags: { palace_incident_outcome: 'guard', jaguars_restored: true, 'initiative.foreign_shielding': true } },
    { flags: { palace_incident_outcome: 'safeguard', protection_reinforced: true } },
  ] },
  'term-debt-second': { slot: [5, 1], cases: [
    { flags: { fund_conditions: true, export_agreement: 'concession', corvel_costed: true, clean_ledger_rate: true }, done: ['p2-sadrah'], setup: g => { g.state.countries.zharan!.relation = 5; } },
    { flags: { arrears: 20, fund_terms_eased: true, zharan_port: 'berth' }, done: ['p2-sadrah'], setup: g => { g.state.countries.zharan!.relation = 5; g.state.countries.federation!.relation = 6; } },
    { flags: { pryce_bargain: true } },
  ] },
  'term-midterm-allocation': { slot: [5, 1], cases: [
    { flags: { fund_conditions: true, 'bench_debt.any': true, debt_second: 'zharan' } },
    { flags: { arrears: 5, debt_second: 'bonds' } },
    { flags: { debt_second: 'repudiate' }, setup: g => { g.state.compass.ECON = -3; } },
  ] },
  'term-export-order': { slot: [5, 1], cases: [
    { flags: { project1_operating: 4, rail_equipment_loan_drawn: true, arenza_terms: 'signed' } },
    { flags: { project1_operating: 1, project2_operating: 4, arenza_terms: 'narrow', export_agreement: 'concession' } },
    { flags: { project1_operating: 1, cartel_toll: true } },
    { flags: { project1_operating: 5 } },
    { flags: { project1_operating: 5 }, setup: ({state:s}) => {
      for (const id of ['selvara','orvane']) {
        const country = s.countries[id]!;
        country.relation = (country.relationStart ?? 0) + 1;
      }
      s.regions.ibira!.infrastructure = Number(s.flags['baseline.infrastructure.ibira']) + 1;
    } },
    { flags: { project1_operating: 3, project2_operating: 4, rail_export_order: 'declined' }, done: ['p2-sadrah'] },
  ] },
  'term-archives': { slot: [5, 1], cases: [
    { flags: { files_petition: 1, files_study: true } }, { flags: { files_petition: 2, files_statement: true } },
    { flags: { files_petition: 3 } }, { flags: {} },
  ] },
  'term-regional-water': { slot: [5, 1], cases: [
    { flags: { famine_relief: 1 } }, { flags: { famine_relief: 2, 'constitution.emergency': 'review' } },
    { flags: { famine_relief: 3, 'constitution.emergency': 'restricted' } },
    // the Senate refuses the order
    { flags: { 'constitution.emergency': 'review', 'fixture.vote_fails': true } },
  ] },
  'region-tapira-trial-record': { slot: [5, 1], cases: [{ flags: { 'vote.tapira_trial_plot': 'passed' } }, { flags: {} }] },
  'term-dry-river': { slot: [5, 2], cases: [
    { flags: {} }, { flags: { cartel_dominance: true, cartel_line: 'ignore', taua_consulted: true, 'project.5': 'selected' } },
    { flags: { tarev_stance: 'federation', cartel_war: true } }, { flags: { tarev_stance: 'zharan', cartels_softened: true } },
  ] },
  'region-ibira-landing': { slot: [6, 1], cases: [
    { flags: { project1_awarded: 1 } }, { flags: { great_project2: 5, cartel_dominance: true, cartel_line: 'soften' } },
    { flags: { project1_awarded: 1, tarev_stance: 'joint', cartel_war: true, ibira_camp: 'titled', ibira_river_service: 'funded', tarev_border_heard: true } },
    { flags: { project1_awarded: 1, tarev_stance: 'pressure' } },
  ] },
  'term-tapira': { slot: [5, 2], cases: [{ flags: {} }, { flags: { tapira_trial_recorded: true, tobacco_draft_action: 'seek_support' } }] },
  'term-tekoku': { slot: [5, 2], cases: [
    { flags: {} }, { flags: { 'constitution.authority': 'state', crisis_nf_mobilization: true, nf_rally_response: 'answered' } },
    { flags: { crisis_nf_mobilization: true, nf_rally_response: 'policed' } },
    // the Front's table asked inside: offered only to a president who works with the Front (lived rewrite, 2 December)
    { flags: { nf_channel: 'tekoku' } }, { flags: { nf_channel: 'refused' } },
  ] },
  'region-tekoku-representation-petition': { slot: [5, 2], cases: [{ flags: { crisis_nf_mobilization: true } }, { flags: { crisis_impasse: true } }] },
  'term-project-second': { slot: [5, 3], cases: [
    { flags: { 'initiative.higher_ed': true, strawberry_research: true, veldmoor_exchange: 'accepted', midterm_budget_reserved: true }, setup: g => { g.state.countries.federation!.relation = 4; } },
    { flags: { project1_awarded: 4, project1_operating: 4, pryce_bargain: true, zharan_port: 'berth', debt_second: 'repudiate' }, setup: g => { g.state.countries.federation!.relation = 2; } },
    { flags: { project1_awarded: 6, project1_held: true, 'initiative.higher_ed': true, tech_partner: 'federation' }, setup: g => { g.state.countries.federation!.relation = 4; } },
    { flags: { project1_awarded: 1 }, setup: g => { g.state.countries.federation!.relation = 4; } },
  ] },
  'party-capital-chairs': { slot: [5, 3], cases: [
    { flags: { cp_agriculture_dispute: true, arrears: 10, fff_cp_offer: true } },
    { flags: { tobacco_draft_action: 'seek_support' } },
    { flags: { tapira_bailout: 'refused', tax_reformed: 1, debt_second: 'suspend' } },
    { flags: { tapira_bailout: 'crews_first', tax_reformed: 2, debt_second: 'zharan', arrears: 4 } },
    { flags: { planting_order: true } }, { flags: { tapira_bailout: 'plain' } },
  ] },
  'party-fff-donations': { slot: [5, 3], cases: [
    { flags: { holy_visit: 'state', vigil_response: 'cleared' } }, { flags: { muul_bridge: true, ca_terms: 'merit' } },
  ] },
  'personal-celia-sunday': { slot: [5, 3], cases: [
    { flags: { mother_visits_promised: true, brother_permit: 'asked', lara_course: 'hold', celia_ill: true }, done: ['p3-marco'] },
    { flags: { celia_visits: 2, mother_visits_promised: true, personal_balance: 0, lara_course: 'harden', brother_permit: 'ordinary', strike_force_used: true, tabernacle_visit_status: 2 }, done: ['p3-marco', 'p2-celia'] },
    { flags: { lara_course: 'corrupt' }, done: ['p3-celia-ill'] },
    { flags: { celia_died: true, 'initiative.transfers': true, project1_operating: 6, crisis_strikes: true }, done: ['p2-celia'] },
    { flags: {} },
  ] },
  'diplomacy-mondrath-note': { slot: [5, 3], cases: [
    { flags: { mondrath_reply: 3 }, setup: g => { g.state.countries.mondrath!.relation = -3; } },
    { flags: { mondrath_reply: 2, crisis_nf_mobilization: true }, setup: g => { g.state.countries.mondrath!.relation = -6; } },
    { flags: { mondrath_reply: 0 } }, { flags: { mondrath_reply: 1 } },
  ] },
};

describe('Chapter 5: every branch of every scene reaches an exit', () => {
  it('the scenes of this pass parse and cross-reference without a warning', () => {
    const mine = [...Object.keys(FIXTURES), 'term-lessa-return', 'region-tekoku-status'];
    expect(content.warnings.filter(w => mine.some(id => w.includes(id)))).toEqual([]);
    for (const id of mine) expect(content.scenes.some(s => s.id === id), id).toBe(true);
    for (const id of ['cartel_war', 'cartel_dominance', 'nf_mobilization', 'faith_unrest']) {
      const crisis = content.crises.find(c => c.id === id)!;
      expect(content.scenes.some(s => s.id === crisis.scene), crisis.scene).toBe(true);
      // signal steps at 0.3 and 0.6 of the threshold, a readable each
      expect((crisis.steps ?? []).map(st => st.at)).toEqual([0.3, 0.6]);
      for (const st of crisis.steps ?? []) for (const readable of st.publish) expect(content.popups.some(p => p.id === readable), readable).toBe(true);
    }
  });

  it('every option of every scene is taken on some playthrough, and each playthrough ends without a warning', () => {
    for (const [id, { slot, cases }] of Object.entries(FIXTURES)) {
      const taken = new Set<string>();
      for (const fixture of cases) {
        for (let seed = 0; seed < 40; seed++) for (const t of play(at(slot[0], slot[1], fixture), id, { seed })) taken.add(t);
      }
      const missing = optionsOf(id).filter(option => !taken.has(option));
      expect(missing, `${id}: options never taken`).toEqual([]);
    }
  }, 120_000);

  it('the second reading offers a word with Lucas Belzens only to a president he has reason to trust', () => {
    const second = { crisis_impasse: true, reform_second_vote: true, ca_terms: 'merit' } as Flags;
    const cold = at(5, 2, { flags: second });
    play(cold, 'term-lessa-return', { prefer: [/open the government's text/i, /speak to lucas/i, /leave the table/i, /leave the file|withdrawing/i] });
    expect(cold.state.flags.lucas_tempered).toBeUndefined();
    const warm = at(5, 2, { flags: { ...second, 'bond.lucas': 2 } });
    const bill = content.bills.find(b => b.id === 'term_pec')!;
    const bench = (game: Game) => projectVote(game.state, bill).parties.find(p => p.party === 'cp')!.position;
    const before = bench(warm);
    play(warm, 'term-lessa-return', { prefer: [/open the government's text/i, /speak to lucas/i, /thank you/i, /call the vote on this text/i, /apply the schedule|file the recorded/i, /file the recorded/i] });
    expect(warm.state.flags.lucas_tempered).toBe(true);
    // one objection of his bench is held back: the Capital Party reads the same text more kindly; his red line stands
    expect(bench(warm)).toBeGreaterThan(before + 0.1);
    warm.state.flags.pec_electoral_proposed = true;
    expect(projectVote(warm.state, bill).parties.find(p => p.party === 'cp')!.immovable).toBe(true);
    // every branch of the second reading still ends
    for (let seed = 0; seed < 40; seed++) play(at(5, 2, { flags: { ...second, 'bond.lucas': seed % 2 ? 2 : 0 } }), 'term-lessa-return', { seed });
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Seeded random walks through the calendar to the end of chapter 5, with the facts that fill each meter planted on
// some seeds so that the crisis scenes and the gated faces are opened by the real calendar.

const VARIANTS: ((flags: Flags, id: string) => void)[] = [
  () => undefined,
  (f, id) => { if (id === 'p2-kesht') Object.assign(f, { cartels_provoked: true, cartels_watch_loud: true, cartel_line: 'pressure', informants: 1, cartel_accommodation: 0 }); },
  (f, id) => { if (id === 'p2-kesht') Object.assign(f, { cartels_softened: true, cartel_accommodation: 2, cartel_line: 'soften', informants: 4, cartels_provoked: false }); },
  (f, id) => { if (id === 'term-results') Object.assign(f, { nf_channel: 'refused', veldra_name_effective: true, fund_privatisation: true, 'security_coop.federation': 'full', 'security_coop.zharan': 'full' }); },
  (f, id) => { if (id === 'term-results') Object.assign(f, { holy_visit: 'state', tabernacle_reach: 14 }); },
  (f, id) => { if (id === 'p1-great-project') f.great_project = 4; },
];
const SEEDS = Array.from({ length: 18 }, (_, i) => i);
let walks: Walk[] | undefined;
const allWalks = () => (walks ??= SEEDS.map(seed => randomWalk(seed, 5, game => {
  const variant = VARIANTS[seed % VARIANTS.length]!;
  const original = game.completeScene.bind(game);
  game.completeScene = (id: string, next?: string) => { original(id, next); variant(game.state.flags, id); };
  // the walk's generator can circle a hub of chapter 4 for ever (its low bits alternate): after two hundred choices
  // inside one scene only the exit-like options are left on offer, so the walk leaves by the door
  const start = game.startScene.bind(game);
  game.startScene = (id: string, opts?: Parameters<typeof start>[1]) => {
    const runner = start(id, opts);
    const next = runner.next.bind(runner);
    let asked = 0;
    runner.next = () => {
      const item = next();
      if (item.type === 'choices' && ++asked > 200) {
        const exits = item.options.filter(o => o.affordable && !o.locked && /finish|enough|leave|return|continue|keep|ready|file this|call the vote|close/i.test(o.choice.label));
        if (exits.length) return { ...item, options: exits };
      }
      return item;
    };
    return runner;
  };
})));

/** Scenes this pass wrote or changed, by the slot where they are offered. */
const SKELETONS: Record<string, string[]> = {
  '5.1': ['term-debt-second', 'term-midterm-allocation', 'term-archives', 'term-regional-water'],
  '5.2': ['term-dry-river', 'term-tapira', 'term-tekoku', 'term-lessa-return'],
  '5.3': ['term-project-second', 'party-capital-chairs', 'party-fff-donations', 'personal-celia-sunday', 'diplomacy-mondrath-note'],
  crises: ['term-cartel-war', 'term-cartel-dominance', 'term-nf-rally', 'term-crisis-vigil'],
};

describe('Chapter 5: the calendar', () => {
  it('eighteen random walks to the end of chapter 5 finish every scene they open, with no runner warning', () => {
    for (const walk of allWalks()) expect(walk.warnings).toEqual([]);
  }, 300_000);

  it('every skeleton scene of the chapter and each of the four crisis scenes is reached by a walk', () => {
    const played = new Set(allWalks().flatMap(walk => [...walk.played]));
    // a crisis that fires at the end of 5.3 plays at 6.1, after these walks stop: it counts when its meter fired
    // (one crisis a turn; the scene itself is played case by case above)
    const fired = new Set(allWalks().flatMap(walk => content.crises.filter(c => walk.game.state.crisis[c.id]?.fired).map(c => c.scene)));
    // the rally is the exception since the balance pass (2 December): without the double count of creditors and
    // security cooperation its meter no longer crosses by 5.3 on these eighteen walks. Whole terms reach it
    // (tests/routes/crisis-neglect.test.ts: Solano never met, by 5.1 to 6.2; submissive to Zharan, at 5.3) and the
    // route below plays the scene
    for (const id of Object.values(SKELETONS).flat()) if (id !== 'term-nf-rally') expect(played.has(id) || (SKELETONS.crises!.includes(id) && fired.has(id)), id).toBe(true);
  }, 300_000);

  it('offers three to six interactions in every turn of the chapter and requires at least one', () => {
    const { game } = runRoute({ until: 4.3 });
    for (const turn of [1, 2, 3]) {
      expect(`${game.state.chapter}.${game.state.turn}`).toBe(`5.${turn}`);
      const offered = game.availableScenes();
      expect(offered.filter(s => game.isRequired(s)).length, `5.${turn} required`).toBeGreaterThanOrEqual(1);
      // the forced Treasury sitting hides the rest of 5.1 until it is played: count what the turn holds in all
      const all = content.scenes.filter(s => game.isAvailable(s)).length;
      expect(all, `5.${turn} offered`).toBeGreaterThanOrEqual(3);
      // play the turn the way the harness does and move on
      for (let i = 0; i < 40; i++) {
        const next = game.forcedScene() ?? game.availableScenes().find(s => !game.isLocked(s));
        if (!next) break;
        play(game, next.id);
      }
      game.endTurn();
    }
  });

  it('5.2 the school term: a cut Education total brings Kaval\'s unsent letter, and a promise can hold it (B21)', () => {
    const game = at(5, 2, { flags: { 'budget.education': 'cut', grad_student: 'asked_stay' } });
    expect(game.isAvailable(game.scene('institution-school-term')!)).toBe(true);
    play(game, 'institution-school-term', { prefer: [/you have my word/i] });
    expect(game.state.flags.kaval_letter).toBe('held');
    expect(game.state.flags.education_restore_promise).toBe(true);
    // the scene plays on every route since review round 2 (the cut face also covers a government that funded nothing)
    expect(at(5, 2).isAvailable(game.scene('institution-school-term')!)).toBe(true);
  });

  it('the Treasury sitting comes before the green case, and both are required', () => {
    const { game } = runRoute({ until: 4.3 });
    expect(game.forcedScene()?.id).toBe('term-debt-second');
    play(game, 'term-debt-second');
    expect(game.forcedScene()?.id).toBe('term-midterm-allocation');
    expect(game.canEndTurn()).toBe(false);
    play(game, 'term-midterm-allocation');
    play(game, 'fiscal-revised-estimate');
    expect(game.canEndTurn()).toBe(true);
    expect(game.state.flags.debt_second).toBe('hold');
    expect(game.state.flags.midterm_budget_reserved).toBe(true);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// The four crises: reachable, avoidable, and absent from an ordinary quiet government.

const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i] };

describe('The crises of chapter 5', () => {
  it('an ordinary quiet government meets none of them and no early ending', () => {
    const { game, played, warnings } = runRoute({ picks: { ...stand } });
    const f = game.state.flags;
    for (const id of ['cartel_war', 'cartel_dominance', 'nf_mobilization', 'faith_unrest', 'palace_incident']) expect(f['crisis_' + id], id).toBeUndefined();
    expect(['handover', 'defeated', 'reelected', undefined]).toContain(f.term_ending as string | undefined);
    expect(played).toContain('term-debt-second');
    expect(played).toContain('term-project-second');
    expect(warnings).toEqual([]);
    // it does read the signals of the Front's meter: a quiet North is not a contented one
    expect(game.state.shownPopups).toContain('sig-nf-banners');
  }, 60_000);

  it('cartel war: public arrests while the cartels are strong bring it at the 5.1 turn end; the army ends it sooner', () => {
    const provoke: Route = { until: 6.3, picks: { 'p1-blue-room': [/make it public/i], 'p2-kesht': [/arrest all three/i], 'term-cartel-war': [/send the army/i] } };
    const { game, steps } = runRoute(provoke);
    const f = game.state.flags;
    expect(fired(game, 'cartel_war')).toBe(true);
    expect(steps.find(s => s.scene === 'term-cartel-war')?.at).toBe('5.2');
    expect(f.cartel_war_response).toBe('army');
    expect(f.crisis_cartel_dominance).toBeUndefined();
    // the war takes their capacity every turn
    const police = runRoute({ ...provoke, picks: { ...provoke.picks, 'term-cartel-war': [/police and courts/i] } }).game;
    expect(game.state.actors.cartels!.capacity).toBeLessThan(police.state.actors.cartels!.capacity - 4);
    expect(game.state.regions.ibira!.stability).toBeLessThan(runRoute({ until: 6.3 }).game.state.regions.ibira!.stability);
  }, 60_000);

  it('cartel war is avoidable: the meter stays under its threshold on the quiet line and once their capacity is low', () => {
    const quiet = at(5, 1, { flags: { cartel_line: 'quiet', cartels_watch_quiet: true, informants: 2 } });
    expect(meter(quiet, 'cartel_war')).toBeLessThan(threshold('cartel_war') * 0.6);
    // arrests on the quiet line, with the courts and the border staff funded: provoked, and still under
    const patient = at(5, 1, { flags: { cartel_line: 'quiet', cartels_provoked: true, informants: 1, 'initiative.judicial': true, 'initiative.border_staff': true }, setup: g => { g.state.actors.cartels!.capacity = 58; } });
    expect(meter(patient, 'cartel_war')).toBeLessThan(threshold('cartel_war'));
    // the same president who also made it public while they were at full strength: over
    const loud = at(5, 1, { flags: { cartel_line: 'pressure', cartels_provoked: true, cartels_watch_loud: true, informants: 1 } });
    expect(meter(loud, 'cartel_war')).toBeGreaterThanOrEqual(threshold('cartel_war'));
    // and a president who weakened them first cannot be drawn into it at all: the gate on capacity
    const weak = at(5, 1, { flags: { cartels_provoked: true, cartel_strike: true }, setup: g => { g.state.actors.cartels!.capacity = 50; } });
    weak.endTurn();
    expect(fired(weak, 'cartel_war')).toBe(false);
  });

  it('the war: boats stopped every other turn, escorts for a project under construction, won when their capacity is low', () => {
    const game = at(5, 2, { flags: { cartel_war: true, cartel_war_response: 'army', project1_awarded: 1 } });
    const s = game.state;
    const fc = s.resources.FC, capacity = s.actors.cartels!.capacity;
    securityTurn(s);
    expect(s.flags['export_disrupted.ibira']).toBe(true);
    expect(s.resources.FC).toBe(fc - SECURITY_TUNING.war.escort);
    expect(s.actors.cartels!.capacity).toBeCloseTo(capacity + SECURITY_TUNING.war.capacity.army!, 5);
    s.turnIndex++;
    securityTurn(s);
    expect(s.flags['export_disrupted.ibira']).toBe(false);
    s.actors.cartels!.capacity = SECURITY_TUNING.war.wonBelow + 1;
    s.actors.cartels!.base.capacity = SECURITY_TUNING.war.wonBelow + 1;
    s.turnIndex++;
    securityTurn(s);
    expect(s.flags.cartel_war).toBe('won');
    expect(s.flags['export_disrupted.ibira']).toBeUndefined();
    // a truce ends the disruption too, and reopens the road to the cartels' order
    const truce = at(5, 3, { flags: { cartel_war: 'truce', cartel_accommodation: 2, crisis_cartel_war: true, cartel_war_disruption: true, 'export_disrupted.ibira': true } });
    securityTurn(truce.state);
    expect(truce.state.flags['export_disrupted.ibira']).toBeUndefined();
    expect(meter(truce, 'cartel_dominance')).toBeGreaterThanOrEqual(threshold('cartel_dominance'));
  });

  it('cartel dominance: easing off and leaving the informants alone brings the calm of Porto Jari; accepting it starts the package', () => {
    const { game, steps } = runRoute({ until: 6.3, picks: { 'p1-blue-room': [/reduce the pressure/i], 'p2-kesht': [/do nothing/i], 'term-cartel-truce': [/here is the government's line/i, /keep it quiet/i], 'term-cartel-dominance': [/leave it as it is/i] } });
    // (the security cabinet of 3.3 is answered in the same spirit: its default, "keep building the cases", would retract the calm)
    const f = game.state.flags;
    expect(fired(game, 'cartel_dominance')).toBe(true);
    expect(steps.find(s => s.scene === 'term-cartel-dominance')?.at).toBe('5.2');
    expect(f.cartel_dominance).toBe(true);
    expect(f.crisis_cartel_war).toBeUndefined();
    // the Federation's answer the turn after, since nothing was agreed with it on the river
    expect(f.federation_certification).toBe('withheld');
    expect(game.state.shownPopups).toContain('sec-federation-certification');
    // the order is theirs: Ibira rests lower in order and its households pay the levy, deeper each turn it stands
    expect(Number(f['standing.cartel_order.stability.ibira'])).toBeLessThan(0);
    expect(Number(f['standing.cartel_order.household.ibira'])).toBeLessThan(0);
    expect(f.cartel_order_stability).toBeUndefined();
    expect(exportYieldFactor(game.state, 'ibira')).toBe(SECURITY_TUNING.tollYield);
    expect(exportYieldFactor(game.state, 'tapira')).toBe(1);
  }, 60_000);

  it('cartel dominance is avoidable, and taking the town back reopens the patient road at a price', () => {
    // ignored at 1.1 and still ignored, but the informants were dealt with: under
    const ignored = at(5, 1, { flags: { cartels_ignored: true, cartel_line: 'ignore', informants: 3 } });
    expect(meter(ignored, 'cartel_dominance')).toBeLessThan(threshold('cartel_dominance'));
    // ignored and nothing done about the informants: over
    const idle = at(5, 1, { flags: { cartels_ignored: true, cartel_line: 'ignore', informants: 4 } });
    expect(meter(idle, 'cartel_dominance')).toBeGreaterThanOrEqual(threshold('cartel_dominance'));
    // a deal at the security cabinet: over on its own
    const deal = at(5, 1, { flags: { cartel_line: 'quiet', cartel_accommodation: 2 } });
    expect(meter(deal, 'cartel_dominance')).toBeGreaterThanOrEqual(threshold('cartel_dominance'));
    // the same deal under an expanded Defense total with the courts on them: under
    const guarded = at(5, 1, { flags: { cartel_line: 'quiet', cartel_accommodation: 2, 'budget.defense': 'high', 'initiative.judicial': true } });
    expect(meter(guarded, 'cartel_dominance')).toBeLessThan(threshold('cartel_dominance'));
    // "we take it back": no package, the accommodation cleared, the war meter two points fuller
    const game = at(5, 2, { flags: { crisis_cartel_dominance: true, cartel_accommodation: 2, 'budget.defense': 'regular', cartels_softened: true } });
    const before = meter(game, 'cartel_war');
    play(game, 'term-cartel-dominance', { prefer: [/take it back/i] });
    expect(game.state.flags.cartel_dominance).toBeUndefined();
    expect(game.state.flags.cartel_line).toBe('quiet');
    expect(meter(game, 'cartel_war')).toBeGreaterThan(before + 3.9);
    expect(game.state.flags.dominance_retaken).toBe(true);
  });

  it('the cartels\' toll lowers what Ibira ships and never stops it', () => {
    const ship = (flags: Flags) => {
      const game = at(6, 1, { flags: { project1_operating: 1, export_agreement: 'standard', export_operating: true, ...flags } });
      const before = game.state.regions.ibira!.output;
      exportTurn(game.state);
      return game.state.regions.ibira!.output / before - 1;
    };
    const clean = ship({});
    expect(clean).toBeGreaterThan(0);
    expect(ship({ cartel_toll: true })).toBeCloseTo(clean * SECURITY_TUNING.tollYield, 6);
    expect(ship({ cartel_dominance: true })).toBeGreaterThan(0);
  });

  it('the National Front: money and authority for Tekoku drain the meter, new creditors and a refused channel fill it', () => {
    // `foreign_charge` is Solano's charge as the vote counts it (relations with the powers, her identity axis)
    const base = { foreign_charge: 3, submission_degree: 3 } as Flags;
    const refusedHim = (g: Game) => { g.state.actors.nf!.capacity += 4; };
    const nothing = at(5, 1, { flags: base });
    expect(meter(nothing, 'nf_mobilization')).toBeLessThan(threshold('nf_mobilization'));
    const retention = at(5, 1, { flags: { ...base, 'constitution.finance': 'retention' } });
    expect(meter(retention, 'nf_mobilization')).toBeLessThan(meter(nothing, 'nf_mobilization') - 4.9);
    // a creditor and the sale list are two more degrees of the same sum (submissionParts): they no longer count twice
    // (refusing him to his face is four points of his party's capacity, as the scene writes it)
    const aggrieved = at(5, 1, { flags: { ...base, foreign_charge: 5, submission_degree: 5, nf_channel: 'refused', debt_creditor: 'zharan', fund_privatisation: true }, setup: refusedHim });
    expect(meter(aggrieved, 'nf_mobilization')).toBeGreaterThanOrEqual(threshold('nf_mobilization'));
    // the same grievances with a pact, or with the hub built in Tekoku, stay under
    expect(meter(at(5, 1, { flags: { ...base, foreign_charge: 5, submission_degree: 5, nf_channel: 'refused', debt_creditor: 'zharan', fund_privatisation: true, nf_pact: 'tekoku' }, setup: g => { refusedHim(g); g.state.actors.nf!.loyalty += 2; } }), 'nf_mobilization')).toBeLessThan(threshold('nf_mobilization'));
    // the rally opens Tekoku's petition without any seat impasse
    const game = at(5, 2, { flags: { crisis_nf_mobilization: true }, setup: g => { g.state.regions.tekoku!.approval = 15; } });
    expect(game.isAvailable(game.scene('region-tekoku-representation-petition')!)).toBe(true);
    game.state.regions.tekoku!.approval = 40;
    expect(game.isAvailable(game.scene('region-tekoku-representation-petition')!)).toBe(false);
  });

  it('the National Front: a president who refused Solano, sold to the Fund\'s list and took a foreign creditor is answered in the square', () => {
    const { game, steps } = runRoute({ until: 6.1, picks: { 'term-debt': [/draw on the fund offer/i], 'term-debt-second': [/roll the fund's loan over/i, /renew it, without new money/i], 'term-nf-rally': [/go up there/i],
      // the refusal is given to Solano in person at 3.2 (`party-nf-solano`), not set from outside
      'party-nf-solano': [/you'll have my answer/i, /i'll be plain/i],
      // and nothing was traded with Pryce at 4.2 for the Fund's vote: she tells him Kunasai is a partner and signs
      'power-pryce-return': [/tell your congress that kunasai is a partner/i] },
      debt: { policy: 2, amount: 40 },
      setup: g => { const original = g.completeScene.bind(g); g.completeScene = (id: string, next?: string) => { original(id, next); if (id === 'term-results') Object.assign(g.state.flags, { veldra_name_effective: true }); }; } });
    expect(game.state.flags.nf_channel).toBe('refused');
    expect(game.state.flags.fund_privatisation).toBe(true);
    expect(fired(game, 'nf_mobilization')).toBe(true);
    expect(steps.some(s => s.scene === 'term-nf-rally')).toBe(true);
    expect(game.state.flags.nf_rally_response).toBe('answered');
    expect(game.state.flags.tekoku_fund).toBe(true);
  }, 60_000);

  it('faith unrest: the reach of the Tabernacle follows schooling and the south; a state visit weighs on it', () => {
    const grow = (flags: Flags, chapters: number, southFalls = false) => {
      const game = at(3, 1, { flags });
      for (let chapter = 3; chapter < 3 + chapters; chapter++) {
        game.state.chapter = chapter;
        if (southFalls) game.state.regions.mognagna!.col -= 2;
        prepareChapterFive(game.state);
        prepareChapterFive(game.state); // counted once per chapter
      }
      return game;
    };
    const F = CHAPTER_FIVE_TUNING.faith;
    expect(grow({}, 3).state.flags.tabernacle_reach).toBe(3 * (F.perChapter + F.withoutSchooling));
    expect(grow({ 'initiative.basic_education': true }, 3).state.flags.tabernacle_reach).toBe(0);
    expect(grow({}, 3, true).state.flags.tabernacle_reach).toBe(3 * (F.perChapter + F.withoutSchooling) + 2 * F.southFell);
    // an ordinary government in chapter 8 is still under; with basic schooling it is nowhere near
    const late = grow({}, 6);
    expect(meter(late, 'faith_unrest')).toBeLessThan(threshold('faith_unrest'));
    expect(meter(grow({ 'initiative.basic_education': true }, 6), 'faith_unrest')).toBeLessThan(threshold('faith_unrest') * 0.3);
    // the state visit of the Holy Father alone brings it in chapter 7, unless something is given first
    const visit = grow({ holy_visit: 'state' }, 5);
    expect(meter(visit, 'faith_unrest')).toBeGreaterThanOrEqual(threshold('faith_unrest'));
    visit.state.flags.muul_bridge = true;
    expect(meter(visit, 'faith_unrest')).toBeLessThan(threshold('faith_unrest'));
    // an Education total cut while the south gets poorer: by chapter 6
    expect(meter(grow({ 'budget.education': 'cut' }, 4, true), 'faith_unrest')).toBeGreaterThanOrEqual(threshold('faith_unrest'));
    // the donations clause passed against the Front: at once
    expect(meter(grow({ 'vote.church_donations': 'passed', holy_visit: 'state' }, 3), 'faith_unrest')).toBeGreaterThanOrEqual(threshold('faith_unrest'));
  });

  it('faith unrest: a president who cuts Education and ignores the churches meets the vigil, after the firm\'s notice the same cut brings', () => {
    // the same cut fills the brain-drain meter (chapter 6 of the term), which is fuller against its threshold and takes
    // the 6.2 turn end; the queue fires one crisis a turn with a quiet turn between, so the vigil follows in chapter 7
    const { game, steps } = runRoute({ until: 7.3, budget: { first: { education: 'cut' } }, picks: { 'term-crisis-vigil': [/bring pastor muul up/i] } });
    expect(fired(game, 'faith_unrest')).toBe(true);
    expect(fired(game, 'brain_drain')).toBe(true);
    const vigil = steps.find(s => s.scene === 'term-crisis-vigil');
    expect(vigil?.at).toMatch(/^[67]\./);
    expect(game.state.flags.muul_bridge).toBe(true);
    expect(game.state.flags.fff_baal_hostile).toBe(true);
  }, 60_000);

  it('one crisis fires per turn end: with two meters full the fuller one comes first and the other waits its turn', () => {
    const game = at(5, 1, { flags: { cartels_softened: true, cartel_accommodation: 2, informants: 4, nf_channel: 'refused', foreign_charge: 5, debt_creditor: 'zharan', fund_privatisation: true, veldra_name_effective: true, 'security_coop.federation': 'full', 'security_coop.zharan': 'full' },
      // the older meters are out of the way: this is about the queue
      // and both meters under test printed their notes in chapter 4, as they do in play (an ordinary crisis is warned first)
      setup: g => {
        g.state.actors.nf!.capacity += 6; g.state.actors.nf!.base.capacity += 6;
        g.state.countries.zharan!.relation = 10; g.state.countries.zharan!.base.relation += 5;
        for (const id of ['strikes', 'impasse', 'avros']) g.state.crisis[id] = { meter: 0, fired: true, signalled: true };
        for (const id of ['cartel_dominance', 'nf_mobilization']) g.state.crisis[id] = { meter: 0, fired: false, signalled: false, steps: [0, 1], warnedTurn: 0 };
      } });
    const first = game.endTurn().firedCrises;
    expect(first).toHaveLength(1);
    expect(['cartel_dominance', 'nf_mobilization']).toContain(first[0]);
    const other = first[0] === 'cartel_dominance' ? 'nf_mobilization' : 'cartel_dominance';
    expect(fired(game, other)).toBe(false);
    play(game, content.crises.find(c => c.id === first[0])!.scene!);
    for (let i = 0; i < 40; i++) { const next = game.forcedScene() ?? game.availableScenes().find(s => game.isRequired(s)); if (!next) break; play(game, next.id); }
    expect(game.endTurn().firedCrises).toEqual([]); // a quiet turn after an ordinary crisis
    for (let i = 0; i < 40; i++) { const next = game.forcedScene() ?? game.availableScenes().find(s => game.isRequired(s)); if (!next) break; play(game, next.id); }
    expect(game.endTurn().firedCrises).toEqual([other]);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// The palace chain: one survival counter.

describe('The survival counter and the guard review', () => {
  it('the first attempt is always survived, whatever was cut', () => {
    const game = at(5, 1, { flags: { jaguars_defunded: true, 'budget.intelligence': 'cut' } });
    expect(survivalCounter(game.state)).toBe(SECURITY_TUNING.survival.min);
    recordPalaceAttempt(game.state);
    expect(game.state.flags.palace_incident_outcome).toBe('survived');
    recordPalaceAttempt(game.state);
    expect(game.state.flags.palace_incident_outcome).toBe('fatal');
  });

  it('the review held in the first scene changes the second attempt', () => {
    const restore = at(5, 2, { flags: { jaguars_defunded: true, palace_attempts: 1, palace_incident_outcome: 'survived' } });
    play(restore, 'term-palace-incident', { prefer: [/keep the account private/i, /restore the guard/i] });
    expect(restore.state.flags.jaguars_restored).toBe(true);
    recordPalaceAttempt(restore.state);
    expect(restore.state.flags.palace_incident_outcome).toBe('guard');
    const reinforce = at(5, 2, { flags: { jaguars_defunded: true, palace_attempts: 1 } });
    play(reinforce, 'term-palace-incident', { prefer: [/keep the account private/i, /reinforce the detail/i] });
    recordPalaceAttempt(reinforce.state);
    expect(reinforce.state.flags.palace_incident_outcome).toBe('safeguard');
    const nothing = at(5, 2, { flags: { jaguars_defunded: true, palace_attempts: 1 } });
    play(nothing, 'term-palace-incident', { prefer: [/keep the account private/i, /keep the current arrangement/i] });
    recordPalaceAttempt(nothing.state);
    expect(nothing.state.flags.palace_incident_outcome).toBe('fatal');
  });

  it('is capped: the Guard, a reinforced detail and a Justice safeguard together survive three attempts and no more', () => {
    const game = at(5, 1, { flags: { protection_reinforced: true, 'initiative.judicial': true } });
    expect(survivalCounter(game.state)).toBe(SECURITY_TUNING.survival.max);
    const outcomes = [1, 2, 3, 4].map(() => { recordPalaceAttempt(game.state); return game.state.flags.palace_incident_outcome; });
    expect(outcomes).toEqual(['survived', 'safeguard', 'guard', 'fatal']);
  });

  it('the palace gate is cartel-driven: an open war opens it without public arrests', () => {
    const gate = content.crises.find(c => c.id === 'palace_incident')!.when!;
    expect(gate).toMatch(/flag\.cartel_war == true \|\| flag\.cartels_provoked/);
    expect(gate).toMatch(/capacity\.cartels >= 60/);
    const game = at(5, 2, { flags: { cartel_war: true }, setup: g => { for (const r of Object.values(g.state.regions)) r.approval = 30; g.state.flags['growth.paused'] = true; } });
    expect(game.endTurn().firedCrises).toContain('palace_incident');
    expect(game.state.flags.palace_incident_outcome).toBe('survived');
    const peace = at(5, 2, { flags: {}, setup: g => { for (const r of Object.values(g.state.regions)) r.approval = 30; } });
    expect(peace.endTurn().firedCrises).not.toContain('palace_incident');
  });
});

// ---------------------------------------------------------------------------------------------------------------
// 5.1: the Treasury sitting.

describe('The second debt decision (term-debt-second)', () => {
  const sitting = (fixture: Fixture, prefer: RegExp[]) => {
    const game = at(5, 1, fixture);
    game.state.nation.debt = 1000;
    const trade = game.state.countries.federation!.trade;
    play(game, 'term-debt-second', { prefer });
    return { game, f: game.state.flags, trade };
  };
  const fund = TUNING.debt.interestRatePerTurn;
  const D = CHAPTER_FIVE_TUNING.debt;

  it('holding the schedule changes nothing', () => {
    const { game, f } = sitting({ flags: { fund_conditions: true } }, [/keep the schedule/i]);
    expect(f.debt_second).toBe('hold');
    expect(f.fund_conditions).toBe(true);
    expect(interestRate(game.state)).toBe(fund);
    expect(game.state.nation.debt).toBe(1000);
  });

  it('rolling the Fund over under its conditions brings the sale list; eased terms or a bargain with Pryce do not', () => {
    expect(sitting({ flags: { fund_conditions: true } }, [/roll the fund/i, /without new money/i]).f.fund_privatisation).toBe(true);
    const bargained = sitting({ flags: { fund_conditions: true, pryce_bargain: true } }, [/roll the fund/i, /without new money/i]);
    expect(bargained.f.fund_privatisation).toBeUndefined();
    // and the bargain buys the lower charge Pryce spoke of (B39 / M21)
    expect(interestRate(bargained.game.state)).toBeCloseTo(fund * (1 - D.rollover.share * D.rollover.bargainSaved), 8);
    const fresh = sitting({ flags: {} }, [/roll the fund/i, /draw the new credit/i]);
    expect(fresh.f.fund_conditions).toBe(true);
    expect(fresh.game.state.nation.debt).toBeGreaterThan(1000);
    expect(sitting({ flags: { no_more_fund: true } }, [/roll the fund/i]).f.debt_second).toBe('hold');
  });

  it('Zharan refinances at half the rate against the berth; the Federation answers once with the trade preference', () => {
    const { game, f, trade } = sitting({ done: ['p2-sadrah'], flags: { fund_conditions: true }, setup: g => { g.state.countries.zharan!.relation = 5; } }, [/hear zharan/i, /sign with zharan/i]);
    expect(f.debt_creditor).toBe('zharan');
    expect(f.zharan_port).toBe('lease');
    expect(f.fund_conditions).toBeUndefined();
    expect(interestRate(game.state)).toBeCloseTo(fund - D.zharan.share * fund * D.zharan.saved, 8);
    expect(game.state.countries.federation!.trade).toBeCloseTo(trade * D.tradeCut, 6);
    // the cut is applied once in the term
    finishChapterFive(game.state, 'term-debt-second');
    expect(game.state.countries.federation!.trade).toBeCloseTo(trade * D.tradeCut, 6);
    // a berth already granted stays a berth; without Sadrah's visit the offer is not on the desk
    expect(sitting({ done: ['p2-sadrah'], flags: { zharan_port: 'berth' }, setup: g => { g.state.countries.zharan!.relation = 5; } }, [/hear zharan/i, /sign with zharan/i]).f.zharan_port).toBe('berth');
    expect(sitting({ flags: {} }, [/hear zharan/i, /sign with zharan/i]).f.debt_second).toBe('hold');
    // the rate follows the answer about the port at 4.3 (B39 / M21): best after the lease, worst after a refusal
    const rate = (port: string) => interestRate(sitting({ done: ['p2-sadrah'], flags: { zharan_port: port }, setup: g => { g.state.countries.zharan!.relation = 5; } }, [/hear zharan/i, /sign with zharan/i]).game.state);
    expect(rate('lease')).toBeCloseTo(fund * (1 - D.zharan.share * 0.6), 8);
    expect(rate('berth')).toBeCloseTo(fund * (1 - D.zharan.share * 0.5), 8);
    expect(rate('refused')).toBeCloseTo(fund * (1 - D.zharan.share * 0.35), 8);
    // even the worst Zharani offer is cheaper than the Federation's bridge loan
    expect(rate('refused')).toBeLessThan(fund * (1 - D.federation.share * D.federation.saved));
  });

  it('the Federation lends against its own ore contract and writes cooperation on the river into the loan', () => {
    const { game, f } = sitting({ flags: { export_agreement: 'concession', fund_conditions: true } }, [/hear the federation/i, /sign with the federation/i]);
    expect(f.debt_creditor).toBe('federation');
    expect(f['security_coop.federation']).toBe('limited');
    expect(f.zharan_financing_closed).toBe(true);
    expect(f.fund_conditions).toBeUndefined();
    expect(interestRate(game.state)).toBeCloseTo(fund - D.federation.share * fund * D.federation.saved, 8);
    expect(sitting({ flags: { export_agreement: 'concession', 'security_coop.federation': 'full' } }, [/hear the federation/i, /sign with the federation/i]).f['security_coop.federation']).toBe('full');
  });

  it('domestic bonds are decided here: the rate follows trust, can be dearer than the Fund, and the proceeds end its conditions', () => {
    const trusted = sitting({ flags: { fund_conditions: true }, setup: g => { g.state.compass.IDEN = 4; for (const r of Object.values(g.state.regions)) r.approval = 70; } }, [/sell bonds/i, /issue the bonds/i]);
    expect(trusted.f.debt_bonds).toBe(true);
    expect(trusted.f.fund_conditions).toBeUndefined();
    expect(Number(trusted.f.debt_bond_rate)).toBeLessThan(fund);
    expect(interestRate(trusted.game.state)).toBeLessThan(fund);
    const doubted = sitting({ flags: {}, setup: g => { g.state.compass.IDEN = -4; for (const r of Object.values(g.state.regions)) r.approval = 30; } }, [/sell bonds/i, /issue the bonds/i]);
    expect(Number(doubted.f.debt_bond_rate)).toBeGreaterThan(fund);
    expect(interestRate(doubted.game.state)).toBeGreaterThan(fund);
    // Fontes says which, in words
    const game = at(5, 1, { setup: g => { g.state.compass.IDEN = 4; for (const r of Object.values(g.state.regions)) r.approval = 70; } });
    prepareChapterFive(game.state);
    expect(game.state.flags.bond_offer).toBe('better');
    expect(bondRate(game.state)).toBe(D.bonds.best);
    // no other scene offers the bond
    const writes = (name: string, value?: FlagValue) => content.scenes.filter(scene => scene.beats.some(beat => beat.steps.some(step => step.type === 'choices' &&
      step.choices.some(c => c.effects.some(e => e.effect.type === 'flag' && e.effect.name === name && (value === undefined || e.effect.value === value)))))).map(scene => scene.id);
    expect(writes('debt_second', 'bonds')).toEqual(['term-debt-second']);
    expect(writes('debt_bonds')).toEqual([]);
  });

  it('repudiation needs the evidence and clean hands; it writes off a share and shocks the economy directly, with no crisis', () => {
    expect(sitting({ flags: {} }, [/we do not owe that part/i]).f.debt_second).toBe('hold');
    expect(sitting({ flags: { corvel_costed: true, corruption: 2 } }, [/we do not owe that part/i]).f.debt_second).toBe('hold');
    const output = (game: Game) => Object.values(game.state.regions).reduce((sum, r) => sum + r.output, 0);
    const before = output(at(5, 1));
    const { game, f } = sitting({ flags: { corvel_costed: true, fund_conditions: true } }, [/we do not owe that part/i, /write it off/i]);
    expect(f.debt_repudiated).toBe('odious');
    expect(f.no_more_fund).toBe(true);
    expect(f.fund_conditions).toBeUndefined();
    expect(game.state.nation.debt).toBeCloseTo(1000 * (1 - D.repudiate.writeOff), 6);
    expect(output(game)).toBeCloseTo(before * (1 - D.repudiate.shock / 100), 3);
    expect(Object.values(game.state.crisis).some(c => c.fired)).toBe(false);
    expect(f.trade_preference_cut).toBe(true);
  });

  it('suspending payments is only for a government already behind: interest stops, the shock is larger, order falls that turn', () => {
    expect(sitting({ flags: {} }, [/we cannot pay/i]).f.debt_second).toBe('hold');
    const order = at(5, 1).state.regions.ibicui!.stability;
    const { game, f } = sitting({ flags: { arrears: 30, debt_policy: 1 } }, [/we cannot pay/i, /suspend payments/i]);
    expect(f.debt_default).toBe(true);
    expect(interestRate(game.state)).toBe(0);
    expect(f.debt_policy).toBe(3);
    expect(game.state.regions.ibicui!.stability).toBeCloseTo(order + D.suspend.stability, 6);
    expect(Object.values(game.state.crisis).some(c => c.fired)).toBe(false);
  });
});

describe('The Fund\'s ceiling at the green case (fund_conditions)', () => {
  const raise = (game: Game, ministry: string, tier: 'regular' | 'high') => {
    const choices = inheritedBudget(content);
    for (const m of content.ministries) { const t = game.state.flags['budget.' + m.id]; if (typeof t === 'string') choices[m.id] = { tier: t as 'low' }; }
    choices[ministry] = { tier };
    return choices;
  };
  const signed = (flags: Flags) => { const game = at(5, 1, { flags }); commitMinistryTotals(game.state, content, inheritedBudget(content), false); game.state.flags.budget_ceiling = 30; return game; };

  it('no department is raised to an expanded total at the windows while the conditions run; increased totals are', () => {
    const game = signed({ fund_conditions: true });
    expect(allocationRefusal(game.state, content, raise(game, 'health', 'high'), true)).toBe('fund');
    expect(allocationRefusalText('fund', game.state, content, true)).toMatch(/Fund's conditions/);
    expect(allocationRefusal(game.state, content, raise(game, 'health', 'regular'), true)).toBeNull();
    // the same rule at the final allocation
    game.state.chapter = 6; game.state.turn = 2;
    expect(allocationRefusal(game.state, content, raise(game, 'education', 'high'), true)).toBe('fund');
    // not at the first signature, and not for what is already expanded
    expect(allocationRefusal(game.state, content, raise(game, 'health', 'high'), false)).not.toBe('fund');
    game.state.flags['budget.health'] = 'high';
    expect(fundConditionsBlock(game.state, raise(game, 'health', 'high'))).toBeNull();
  });

  it('without the conditions, or once a new creditor or the bond replaced the Fund\'s share, the case takes it', () => {
    const free = signed({});
    expect(allocationRefusal(free.state, content, raise(free, 'health', 'high'), true)).toBeNull();
    const game = signed({ fund_conditions: true });
    game.state.nation.debt = 1000;
    play(game, 'term-debt-second', { prefer: [/sell bonds/i, /issue the bonds/i] });
    expect(allocationRefusal(game.state, content, raise(game, 'health', 'high'), true)).toBeNull();
  });
});

describe('The loading schedule (term-export-order)', () => {
  it('the ore offtake writes the contract the export engine reads, and a first refusal granted earlier is only confirmed', () => {
    const market = at(6, 2, { flags: { project2_operating: 1 } });
    expect(market.isAvailable(market.scene('term-export-order')!)).toBe(true);
    play(market, 'term-export-order', { prefer: [/sell at the market price/i] });
    expect(market.state.flags.export_agreement).toBe('standard');
    expect(market.state.flags.export_order).toBe('signed');
    const refusal = at(5, 1, { flags: { project1_operating: 1, export_agreement: 'concession' } });
    play(refusal, 'term-export-order', { prefer: [/sign the departures/i] });
    expect(refusal.state.flags.export_agreement).toBe('concession');
    expect(refusal.state.flags.ore_offtake).toBe('concession');
  });

  it('opening the survey road allows ordinary rail bookings but no ore contract or freight', () => {
    const road = { project1_operating: 1, taua_award_scope: 'road' };
    const alone = at(5, 2, { flags: road });
    expect(alone.isAvailable(alone.scene('term-export-order')!)).toBe(false);
    const game = at(6, 2, { flags: { ...road, project2_operating: 4, rail_equipment_loan_drawn: true } });
    play(game, 'term-export-order', { prefer: [/sign the zharani order/i, /market price/i, /the ore goes by rail/i] });
    expect(game.state.flags.rail_export_order).toBe('reserved');
    for (const key of ['export_order', 'ore_offtake', 'ore_on_rail']) expect(game.state.flags[key]).toBeUndefined();
  });

  it('a route with no plan signs nothing: the ore waits and Mognagna stays free to sell', () => {
    const game = at(6, 2, { flags: { project1_operating: 1, project2_operating: 3 }, done: ['p2-sadrah'] });
    play(game, 'term-export-order');
    expect(game.state.flags.ore_offtake).toBe('declined');
    expect(game.state.flags.export_order).toBeUndefined();
    const both = at(6, 2, { flags: { project1_operating: 4, project2_operating: 3, rail_export_order: 'declined' }, done: ['p2-sadrah'] });
    play(both, 'term-export-order');
    expect(both.state.flags.zharan_trade).toBe('declined');
  });

  it('comes back when a later project gives the meeting a new item', () => {
    const game = at(5, 1, { flags: { project1_operating: 4, rail_equipment_loan_drawn: true } });
    play(game, 'term-export-order', { prefer: [/sign the zharani order/i] });
    expect(game.state.flags.rail_export_order).toBe('reserved');
    expect(game.isAvailable(game.scene('term-export-order')!)).toBe(false);
    game.state.flags.project2_operating = 1;
    prepareChapterFive(game.state);
    expect(game.isAvailable(game.scene('term-export-order')!)).toBe(true);
    play(game, 'term-export-order', { prefer: [/keep the ore in the yard/i, /the ore goes by rail/i] });
    expect(game.state.flags.ore_offtake).toBe('declined');
    expect(game.state.flags.ore_on_rail).toBe('rail');
    prepareChapterFive(game.state);
    expect(game.isAvailable(game.scene('term-export-order')!)).toBe(false);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// 5.2: the Ibira visit.

describe('The Ibira visit', () => {
  it('has two faces: the pier for a government without the mine in round one, the landing for one with a mine or river project', () => {
    const none = at(5, 2);
    expect(none.isAvailable(none.scene('term-dry-river')!)).toBe(true);
    const mine = at(5, 2, { flags: { project1_awarded: 1 } });
    expect(mine.isAvailable(mine.scene('term-dry-river')!)).toBe(false);
    const later = at(6, 1, { flags: { project1_awarded: 1 } });
    expect(later.isAvailable(later.scene('region-ibira-landing')!)).toBe(true);
  });

  it('decides each item once across the two faces, and the first host taken writes the stance on the river', () => {
    const game = at(5, 2);
    play(game, 'term-dry-river', { prefer: [/what does the town need/i, /fund the clinic boat/i, /who are the families/i, /title the plots/i, /someone has crossed/i, /joint river patrol/i, /afternoon boat/i] });
    const f = game.state.flags;
    expect(f.ibira_river_service).toBe('funded');
    expect(f.ibira_camp).toBe('titled');
    expect(f.tarev_stance).toBe('joint');
    expect(f.tarev_stance_turn).toBe(game.state.turnIndex);
    // a mine taken in round two brings the landing at 6.1: the consent meeting alone
    Object.assign(game.state, { chapter: 6, turn: 1 });
    f.great_project2 = 1;
    const trail = play(game, 'region-ibira-landing', { seed: 3 });
    expect(trail.filter(t => !t.startsWith('opening:') && !t.startsWith('town:'))).toEqual([]);
    expect(f.tarev_stance).toBe('joint');
    // a stance written earlier in Pryce's or Sadrah's hub is not offered again at the pier
    const earlier = at(5, 2, { flags: { tarev_stance: 'federation' } });
    play(earlier, 'term-dry-river', { prefer: [/someone has crossed/i, /nothing to add/i, /afternoon boat/i] });
    expect(earlier.state.flags.tarev_stance).toBe('federation');
    expect(earlier.state.flags.tarev_stance_turn).toBeUndefined();
  });

  it('Tarev\'s envoy thanks a government that left the cartels alone', () => {
    const game = at(5, 2, { flags: { cartel_line: 'ignore', cartels_ignored: true } });
    const relation = game.state.countries.tarev!.relation;
    const heard: string[] = [];
    const runner = game.startScene('term-dry-river');
    const want = [/someone has crossed/i, /the border stays as it is/i, /afternoon boat/i];
    for (let step = 0; step < 400; step++) {
      const item = runner.next();
      if (item.type === 'end') break;
      if (item.type === 'prose') heard.push(item.prose.text);
      if (item.type === 'choices') {
        const options = item.options.filter(o => o.affordable && !o.locked);
        const i = want.findIndex(re => options.some(o => re.test(o.choice.label)));
        runner.choose(options.find(o => want[i]!.test(o.choice.label))!.index);
        want.splice(i, 1);
      }
    }
    expect(heard.join(' ')).toMatch(/calm on the river/);
    expect(game.state.flags.tarev_stance).toBe('none');
    expect(game.state.countries.tarev!.relation).toBe(relation + 1);
  });

  it('skipping the visit is an answer: the border is left as it is from 6.2', () => {
    const game = at(6, 2);
    chapterFiveSkips(game.state);
    expect(game.state.flags.tarev_stance).toBe('none');
    expect(game.state.flags.ibira_camp).toBeUndefined();
  });
});

describe('Skipped meetings of chapter 5 leave a defined state', () => {
  it('Tapira, the donations clause and the Mondrath note', () => {
    const game = at(5, 3);
    chapterFiveSkips(game.state);
    expect(game.state.flags.tapira_bailout).toBe('unanswered');
    expect(game.state.flags.church_donations_position).toBeUndefined();
    Object.assign(game.state, { chapter: 6, turn: 1 });
    game.state.countries.mondrath!.relation = -5;
    chapterFiveSkips(game.state);
    expect(game.state.flags.church_donations_position).toBe('unanswered');
    expect(game.state.flags.mondrath_note).toBe('unanswered');
    expect(game.state.countries.mondrath!.relation).toBe(-6);
    // played meetings are left alone
    const played = at(6, 1, { flags: { tapira_bailout: 'plain', church_donations_position: 'register', mondrath_note: 'assure' }, done: ['term-tapira', 'party-fff-donations', 'diplomacy-mondrath-note'] });
    chapterFiveSkips(played.state);
    expect(played.state.flags).toMatchObject({ tapira_bailout: 'plain', church_donations_position: 'register', mondrath_note: 'assure' });
    // a president who waited for the water schedule did answer Tapira
    const waited = at(5, 3, { flags: { planting_wait: true }, done: ['term-tapira'] });
    chapterFiveSkips(waited.state);
    expect(waited.state.flags.tapira_bailout).toBeUndefined();
  });
});

describe('Tapira and the trial', () => {
  it('the planting measure is cheaper once the trial is on the register', () => {
    const cost = (flags: Flags) => { const game = at(5, 2, { flags }); play(game, 'term-tapira', { prefer: [/support the costed planting/i] }); return 300 - game.state.resources.FC; };
    expect(cost({})).toBe(9);
    expect(cost({ tapira_trial_recorded: true })).toBe(5);
    const game = at(5, 2);
    play(game, 'term-tapira', { prefer: [/back pay is paid first/i] });
    expect(game.state.flags.tapira_bailout).toBe('crews_first');
    expect(game.state.compass.WELF).toBe(at(5, 2).state.compass.WELF + 1);
  });

  it('the trial record opens from 5.1 once the trial has been held', () => {
    const game = at(5, 1, { done: ['region-tapira-trial'], flags: { 'vote.tapira_trial_plot': 'passed' } });
    expect(game.isAvailable(game.scene('region-tapira-trial-record')!)).toBe(true);
    play(game, 'region-tapira-trial-record', { prefer: [/keep the first measurements/i] });
    expect(game.state.flags.tapira_trial_recorded).toBe(true);
    const early = at(4, 3, { done: ['region-tapira-trial'] });
    expect(early.isAvailable(early.scene('region-tapira-trial-record')!)).toBe(false);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// 5.3.

describe('The second selection (term-project-second)', () => {
  it('quotes the award prices in force for every project it pitches', () => {
    const text = readFileSync('content/scenes/term/term-project-second.md', 'utf8');
    // the appraisals are read out before the list (they were questions in it): Fontes's line follows each pitch
    const pitch = (opens: string) => { const i = text.indexOf(opens); expect(i, opens).toBeGreaterThan(-1); return text.slice(i, text.indexOf('\n', text.indexOf('Alexander Fontes', i))); };
    const opens: Record<number, string> = { 1: 'Tauá, in the upper Ibira', 2: 'A campus wing in Atiaiaba', 3: 'Cisterns in the sert', 4: 'Tapira to the port at Katanaí', 5: 'Landings and a regular boat service on the Ibira', 6: 'The housing and sanitation works President Luz began' };
    for (const [project, line] of Object.entries(opens)) expect(pitch(line), line).toContain(`${projectPrice(2, Number(project), 'state').toFixed(1)} as a state company`);
  });

  it('the priority, then who pays: the partner\'s money arrives now and goes back if nothing is signed', () => {
    const game = at(5, 3, { setup: g => { g.state.countries.federation!.relation = 4; } });
    const trail = play(game, 'term-project-second', { prefer: [/ibira river network/i, /lucia brandt's co-investment/i] });
    expect(trail.map(t => t.split(':')[0])).toEqual(['room', 'finance']);
    const f = game.state.flags;
    expect(f.great_project2).toBe(5);
    expect(f.project2_financing).toBe('private');
    expect(f.private_coinvestment).toBe(true);
    expect(game.state.resources.FC).toBe(320);
    expect(game.state.compass.ECON).toBe(at(5, 3).state.compass.ECON - 1);
    Object.assign(game.state, { chapter: 7, turn: 1 });
    prepareChapterFive(game.state);
    expect(f.project2_advance_returned).toBe(true);
    expect(game.state.resources.FC).toBeLessThanOrEqual(300);
    // signed in time, it stays
    const built = at(5, 3);
    play(built, 'term-project-second', { prefer: [/national railway/i, /lucia brandt's co-investment/i] });
    built.state.flags.project2_awarded = 4;
    Object.assign(built.state, { chapter: 7, turn: 1 });
    const cash = built.state.resources.FC;
    chapterFiveSkips(built.state);
    prepareChapterFive(built.state);
    expect(built.state.flags.project2_advance_returned).toBeUndefined();
    expect(built.state.resources.FC).toBeGreaterThanOrEqual(cash - 20);
  });

  it('both powers pay only while both relations hold; a president who played them against each other loses both offers', () => {
    const offered = (setup: (g: Game) => void, flags: Flags = {}) => {
      const game = at(5, 3, { flags, setup });
      const runner = game.startScene('term-project-second');
      for (let step = 0; step < 200; step++) {
        const item = runner.next();
        if (item.type !== 'choices') continue;
        if (runner.currentBeat === 'finance') return item.options.map(o => o.choice.label).join(' | ');
        runner.choose(item.options.find(o => /mognagna water/i.test(o.choice.label))!.index);
      }
      return '';
    };
    const good = (g: Game) => { g.state.countries.federation!.relation = 4; g.state.countries.zharan!.relation = 5; };
    expect(offered(good)).toMatch(/both powers/i);
    expect(offered(g => { good(g); g.state.countries.federation!.relation = 2; })).not.toMatch(/both powers|arennian federation's money/i);
    expect(offered(g => { good(g); g.state.countries.federation!.relation = 2; })).toMatch(/zharan's money/i);
    const shopped = offered(g => { good(g); g.state.countries.federation!.relation = 2; }, { pryce_bargain: true, zharan_port: 'berth' });
    expect(shopped).not.toMatch(/zharan's money|federation's money|both powers/i);
    expect(shopped).toMatch(/keep it domestic/i);
    expect(shopped).toMatch(/lucia brandt/i);
  });

  it('the hub names who runs it here or leaves it for the campus', () => {
    const hub = { 'initiative.higher_ed': true, strawberry_research: true } as Flags;
    const named = at(5, 3, { flags: hub });
    play(named, 'term-project-second', { prefer: [/technology and university hub/i, /public university runs it/i, /keep it domestic/i] });
    expect(named.state.flags.great_project2).toBe(2);
    expect(named.state.flags.hub_partner).toBe('university');
    const later = at(5, 3, { flags: hub });
    play(later, 'term-project-second', { prefer: [/technology and university hub/i, /decide that on the campus/i, /keep it domestic/i] });
    expect(later.state.flags.hub_partner).toBeUndefined();
    // without graduates and a partner the hub is not on the table, and Marne says why
    const none = at(5, 3);
    expect(optionsOf('term-project-second').length).toBeGreaterThan(0);
    const runner = none.startScene('term-project-second');
    const heard: string[] = [];
    for (let step = 0; step < 50; step++) { const item = runner.next(); if (item.type === 'prose') heard.push(item.prose.text); if (item.type === 'choices') { expect(item.options.some(o => /technology and university hub/i.test(o.choice.label))).toBe(false); break; } }
    expect(heard.join(' ')).toMatch(/no model for the technology hub/);
  });
});

describe('The Capital Party at mid-term (party-capital-chairs)', () => {
  it('is offered on every route while the party holds two seats, with Lucas Belzens in the room on both faces', () => {
    const scene = content.scenes.find(s => s.id === 'party-capital-chairs')!;
    expect(scene.meta.portraits).toEqual(expect.arrayContaining(['vando', 'belzens']));
    const plain = at(5, 3);
    expect(plain.isAvailable(plain.scene('party-capital-chairs')!)).toBe(true);
    const trail = play(plain, 'party-capital-chairs', { prefer: [/no new taxes/i] });
    expect(trail).toEqual(['ask:4']);
    expect(plain.state.flags['rival.lucas.charge']).toBe('none');
    expect(plain.state.flags.no_new_taxes_pledge).toBe(true);
    const wing = at(5, 3, { flags: { cp_agriculture_dispute: true, arrears: 12 } });
    const split = play(wing, 'party-capital-chairs', { prefer: [/full bench/i, /not your campaign leaflet/i] });
    expect(split).toEqual(['wing:1', 'ask:3']);
    expect(wing.state.flags.cp_agriculture_response).toBe('full_bench');
    expect(wing.state.flags['rival.lucas.charge']).toBe('arrears');
    expect(wing.state.actors.cp!.base.capacity).toBe(54);
    // putting him off leaves what the table at 4.1 wrote
    const later = at(5, 3, { flags: { 'rival.lucas.charge': 'seats' } });
    play(later, 'party-capital-chairs');
    expect(later.state.flags['rival.lucas.charge']).toBe('seats');
    const gone = at(5, 3, { setup: g => { g.state.actors.cp!.seats = 1; } });
    expect(gone.isAvailable(gone.scene('party-capital-chairs')!)).toBe(false);
  });
});

describe('The donations clause (party-fff-donations)', () => {
  it('left to the Senate it falls; with the government behind it, it carries and the Front answers', () => {
    const senate = at(5, 3);
    play(senate, 'party-fff-donations', { prefer: [/leave it to the senate/i] });
    expect(senate.state.flags['vote.church_donations']).toBe('failed');
    expect(senate.state.compass.RELIG).toBe(at(5, 3).state.compass.RELIG);
    const backed = at(5, 3);
    const fff = backed.state.actors.fff!.loyalty;
    play(backed, 'party-fff-donations', { prefer: [/backs the clause/i] });
    expect(backed.state.flags['vote.church_donations']).toBe('passed');
    expect(backed.state.compass.RELIG).toBe(at(5, 3).state.compass.RELIG - 2);
    expect(backed.state.compass.STRUCT).toBe(at(5, 3).state.compass.STRUCT + 1);
    expect(backed.state.actors.fff!.loyalty).toBeLessThanOrEqual(fff - 5);
    // and it weighs on the vigil at once
    expect(meter(backed, 'faith_unrest')).toBeGreaterThan(meter(senate, 'faith_unrest') + 3);
  });

  it('registers only, or withdrawn for the Front\'s votes', () => {
    const register = at(5, 3);
    play(register, 'party-fff-donations', { prefer: [/registers, yes/i] });
    expect(register.state.flags).toMatchObject({ church_donations_position: 'register', church_donations_scope: 'register' });
    expect(register.state.flags['vote.church_donations']).toBeUndefined();
    expect(register.state.compass.RELIG).toBe(at(5, 3).state.compass.RELIG - 1);
    const withdrawn = at(5, 3);
    play(withdrawn, 'party-fff-donations', { prefer: [/withdraw it, senator/i] });
    expect(withdrawn.state.flags).toMatchObject({ church_donations_position: 'withdrawn', fff_deal: 'donations' });
    expect(withdrawn.state.compass.RELIG).toBe(at(5, 3).state.compass.RELIG + 1);
    expect(withdrawn.state.compass.STRUCT).toBe(at(5, 3).state.compass.STRUCT - 1);
  });
});

describe('The family Sunday and the day off (personal-celia-sunday)', () => {
  it('is optional, and has a face for a president with no family thread', () => {
    const scene = content.scenes.find(s => s.id === 'personal-celia-sunday')!;
    const game = at(5, 3);
    expect(game.isRequired(scene)).toBe(false);
    expect(play(game, 'personal-celia-sunday', { prefer: [/of course she can/i] })).toEqual(['market:2']);
    expect(game.state.flags.day_off).toBe('public');
    const strike = at(5, 3, { flags: { strike_unresolved: true } });
    expect(strike.isAvailable(scene)).toBe(false);
  });

  it('at her mother\'s table: the envelope, her own money, and whether she stays', () => {
    const game = at(5, 3, { flags: { mother_visits_promised: true, celia_visits: 1 } });
    play(game, 'personal-celia-sunday', { prefer: [/envelope on the dresser/i, /kitchen on marco's street/i, /how are the two of you/i, /pay for the course/i, /it can wait until morning/i] });
    expect(game.state.flags).toMatchObject({ celia_gift: 'kitchen', family_helped: true, family_helped_who: 'sister', personal_balance: 4, celia_visits: 2, day_off: 'taken' });
    const short = at(5, 3, { done: ['p2-celia'] });
    play(short, 'personal-celia-sunday');
    expect(short.state.flags.day_off).toBe('cut_short');
    expect(short.state.flags.celia_gift).toBeUndefined();
  });
});

describe('The neighbours\' letters (diplomacy-mondrath-note)', () => {
  it('reads how the first letter was answered and opens the face that follows from it', () => {
    const talks = at(5, 3, { flags: { mondrath_reply: 3 }, setup: g => { g.state.countries.mondrath!.relation = -3; } });
    expect(play(talks, 'diplomacy-mondrath-note', { prefer: [/accept their date/i] })).toEqual(['talks:1']);
    expect(talks.state.flags.strait_port_terms).toBe('hold_charge_agreed');
    const cold = at(5, 3, { flags: { mondrath_reply: 2 }, setup: g => { g.state.countries.mondrath!.relation = -6; } });
    const iden = cold.state.compass.IDEN;
    expect(play(cold, 'diplomacy-mondrath-note', { prefer: [/public rebuke/i] })).toEqual(['tension:2']);
    expect(cold.state.flags.mondrath_note).toBe('rebuke');
    expect(cold.state.compass.IDEN).toBe(iden + 1);
    expect(cold.state.countries.mondrath!.relation).toBe(-7);
    const trade = at(5, 3, { flags: { mondrath_reply: 0, crisis_nf_mobilization: true } });
    play(trade, 'diplomacy-mondrath-note', { prefer: [/trade protocol/i] });
    expect(trade.state.flags).toMatchObject({ mondrath_note: 'assure', mondrath_trade: true });
    const quiet = at(5, 3, { flags: { mondrath_reply: 1 } });
    expect(play(quiet, 'diplomacy-mondrath-note')).toEqual(['courtesy:1']);
    expect(quiet.state.flags.mondrath_note).toBe('unanswered');
  });
});

describe('What reaches the papers at midterm', () => {
  const stories = (game: Game, prefix: string) => game.collectEdition().papers.flatMap(p => p.items)
    .filter(item => item.id.startsWith(prefix)).map(item => item.id.slice(prefix.length));

  it.each([
    ['backed', 'passed', 'passed'], ['senate', 'watered', 'amended'], ['backed', 'failed', 'kept'],
    ['register', '', 'register'], ['withdrawn', '', 'withdrawn'], ['unanswered', '', 'unheard'],
  ])('reports the donations outcome once for %s / %s', (position, vote, report) => {
    const game = at(5, 3, { flags: { church_donations_position: position, 'vote.church_donations': vote } });
    expect(stories(game, 'n53-voice-donations-')).toEqual([report]);
  });

  it.each([
    [/correct the notices/i, 'corrected'], [/additional applications/i, 'staffed'], [/bring your table inside/i, 'front'],
  ] as const)('reports the actual registry instruction for %s', (choice, report) => {
    const game = at(5, 2, { flags: { nf_channel: 'open' } });
    play(game, 'term-tekoku', { prefer: [choice] });
    expect(stories(game, 'n52-clarion-queue-')).toEqual([report]);
  });

  it.each([
    [/of course she can/i, true], [/no picture today/i, false], [/leave when Mertens/i, false],
  ] as const)('only prints the market picture with permission (%s)', (choice, allowed) => {
    const game = at(5, 3);
    play(game, 'personal-celia-sunday', { prefer: [choice] });
    expect(stories(game, 'n53-voice-market')).toHaveLength(allowed ? 1 : 0);
  });

  it('distinguishes a public tax pledge from the refusal Lucas takes to the forum', () => {
    const yes = at(5, 3);
    play(yes, 'party-capital-chairs', { prefer: [/no new taxes/i] });
    expect(stories(yes, 'n53-ledger-pledge')).toHaveLength(1);
    const no = at(5, 3);
    play(no, 'party-capital-chairs', { prefer: [/tie the Treasury/i] });
    expect(no.state.flags.lucas_tax_pledge_refused).toBe(true);
    expect(stories(no, 'n53-ledger-pledge')).toHaveLength(0);
  });

  it.each([
    [{ 'vote.term_lessa_return': 'passed' }, 'seats'],
    [{ pec_second_reading: true, 'vote.term_pec': 'passed', pec_representation: 'population' }, 'seats'],
    [{ pec_second_reading: true, 'vote.term_pec': 'passed', pec_representation: 'equal' }, 'package'],
    [{ pec_second_reading: true, 'vote.term_pec': 'failed' }, 'failed'],
  ] as const)('prints a second reading only after a recorded vote, including later sittings (%s)', (flags, result) => {
    const game = at(6, 2, { flags: { ...flags } });
    expect(stories(game, 'ledger-second-reading-')).toEqual([]);
    game.state.flags.lessa_second_sitting_closed = 'voted';
    expect(stories(game, 'ledger-second-reading-')).toEqual([result]);
    expect(stories(game, 'ledger-second-reading-')).toEqual([]);
  });

  it('renews the inherited balance without attaching a new loan to a zero draw', () => {
    const game = at(5, 1);
    game.state.nation.debt = 1000;
    play(game, 'term-debt-second', { prefer: [/roll the fund/i, /draw the new credit/i], draw: 0 });
    expect(game.state.flags.debt_second).toBe('rollover');
    expect(game.state.flags.fund_conditions).toBeFalsy();
    expect(game.state.flags.fund_privatisation).toBeFalsy();
    expect(game.state.flags.debt_borrowed).toBe(false);
    expect(game.state.nation.debt).toBe(1000);
    expect(stories(game, 'n51-ledger-debt-')).toEqual(['renewed']);
  });
});
