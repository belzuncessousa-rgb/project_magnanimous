/// <reference types="node" />
// Scene skeletons of chapter 4 (docs/story/arcs/_MERGED-PROPOSAL.md, sections D and F): every new or changed scene is
// reached by a route, finishes on every branch, and writes the flags the later chapters read.
import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { randomWalk, type Walk } from './random-walk';
import { Game } from '../../src/game/game';
import { crisisPressure } from '../../src/core/crisis';
import { resolveVote } from '../../src/game/politics';
import { COURSE_TUNING } from '../../src/game/course';
import { CHAPTER_FOUR_TUNING, applyPreferenceCut, chapterFourSkips } from '../../src/game/chapter-four';

const flagsOf = (game: Game) => game.state.flags;
const picksOf = (trace: ReturnType<typeof runRoute>, scene: string) => trace.steps.filter(s => s.scene === scene).flatMap(s => s.choices).join(' | ');
const heardIn = (trace: ReturnType<typeof runRoute>, scene: string) => trace.steps.filter(s => s.scene === scene).flatMap(s => s.heard).join(' / ');
const playedAt = (trace: ReturnType<typeof runRoute>, scene: string) => trace.steps.find(s => s.scene === scene)?.at;
const rail = { 'p1-great-project': [/national railway/i] };
const mine = { 'p1-great-project': [/rare earths/i] };
const sewer = { 'p1-great-project': [/housing and sanitation/i] };
const strikes = () => content.crises.find(c => c.id === 'strikes')!;

/** A game standing at the start of a slot (the route is played to the end of the turn before it). */
const before: Record<string, number> = { '4.1': 3.3, '4.2': 4.1, '4.3': 4.2, '5.1': 4.3 };
const startOf = (slot: keyof typeof before, route: Route = {}) => runRoute({ ...route, until: before[slot]! }).game;

/** Plays one scene directly: the first preference that matches an offered option is taken and consumed, otherwise the
 *  first option. Returns the labels taken and every line shown. Votes are called without deals. */
function play(game: Game, id: string, prefs: RegExp[] = []): { taken: string[]; heard: string; offered: string[] } {
  const left = [...prefs];
  const runner = game.startScene(id);
  const taken: string[] = [], lines: string[] = [], offered: string[] = [];
  for (let step = 0; step < 2000; step++) {
    const item = runner.next();
    if (item.type === 'prose') lines.push(`${item.prose.speaker ? item.prose.speaker + ': ' : ''}${item.prose.text}`);
    else if (item.type === 'end') {
      expect(runner.warnings, id).toEqual([]);
      game.completeScene(id, item.nextScene);
      return { taken, heard: lines.join(' / '), offered };
    } else if (item.type === 'choices') {
      const options = item.options.filter(o => o.affordable && !o.locked);
      offered.push(...options.map(o => o.choice.label));
      let chosen = undefined as (typeof options)[number] | undefined;
      for (let i = 0; i < left.length && !chosen; i++) {
        chosen = options.find(o => left[i]!.test(o.choice.label));
        if (chosen) left.splice(i, 1);
      }
      chosen ??= options[0]!;
      taken.push(chosen.choice.label);
      runner.choose(chosen.index);
    } else if (item.type === 'ui' && item.action === 'vote') {
      const bill = content.bills.find(b => b.id === item.arg);
      if (bill) resolveVote(game.state, bill, {});
    }
  }
  throw new Error(`${id} did not finish`);
}
const available = (game: Game, id: string) => game.availableScenes().some(s => s.id === id);

// ---------------------------------------------------------------------------------------------------------------
// Seeded random walks through chapters 1 to 4: every available scene is opened and every choice is taken at random.
// The setup spreads the walks over the first projects and plants the facts that open the gated faces of chapter 4.

const SEEDS = Array.from({ length: 40 }, (_, i) => i);
let walks: Walk[] | undefined;
const allWalks = () => (walks ??= SEEDS.map(seed => randomWalk(seed, 4, game => {
  const project = [1, 4, 6, 0][seed % 4]!;
  const original = game.completeScene.bind(game);
  game.completeScene = (id: string, next?: string) => {
    original(id, next);
    const f = game.state.flags;
    if (id === 'p1-great-project') f.great_project = project;
    // faces that need a fact the calendar reaches rarely: the Avros case (a funded department), the security cabinet's
    // explicit calm, an arrested Marco, the compact talks, the domestic monitoring programme
    if (id === 'term-results' && seed % 5 === 0) { f['initiative.labor_compact'] = true; }
    if (id === 'term-results' && seed % 5 === 1) { f['initiative.domestic_monitoring'] = true; f.cartel_accommodation = 2; }
    if (id === 'p3-crisis-strikes' && seed % 2 === 0 && f.strike_outcome === 3) f.marco_arrested = true;
  };
  if (seed % 6 === 2) {
    // the Avros case breaks early: the crisis is fired by hand at the end of 3.2 so the bench's price is asked in chapter 4
    const end = game.endTurn.bind(game);
    game.endTurn = () => {
      const s = game.state;
      if (s.chapter === 3 && s.turn === 3 && !s.flags.crisis_avros) { s.crisis.avros = { meter: 99, fired: true, signalled: true }; s.flags.crisis_avros = true; }
      return end();
    };
  }
}, { mix: true })));

/** Scenes this pass wrote or changed, by the slot where they are offered. */
const SKELETONS: Record<string, string[]> = {
  '4.1': ['p2-reform-push', 'term-pec-draft', 'term-pec-vote', 'institution-defense-report', 'p3-project-incident', 'institution-kesht-referral'],
  '4.2': ['p3-tax-reform', 'power-pryce-return', 'diplomacy-veldmoor-academy', 'region-ibicui-port-gate', 'p3-celia-ill', 'party-fff-centre'],
  '4.3': ['p3-year-end', 'power-sadrah-port', 'institution-tax-notice', 'term-bench-after-avros', 'party-tabernacle-visit', 'region-tapira-trial'],
};

describe('Chapter 4: every branch reaches an exit', () => {
  it('forty random walks finish every scene they open, with no runner warning', () => {
    for (const walk of allWalks()) expect(walk.warnings).toEqual([]);
  });

  it('every skeleton scene of the chapter is reached by a walk', () => {
    const played = new Set(allWalks().flatMap(walk => [...walk.played]));
    for (const id of Object.values(SKELETONS).flat()) expect(played.has(id), id).toBe(true);
  });

  it('prints the beats the walks never entered', () => {
    const trail = new Set(allWalks().flatMap(walk => [...walk.trail]));
    const missing: string[] = [];
    for (const id of Object.values(SKELETONS).flat()) {
      const scene = content.scenes.find(s => s.id === id)!;
      for (const beat of scene.beats) {
        if (beat.steps.some(step => step.type === 'choices') && ![...trail].some(t => t.startsWith(`${id}/${beat.id}:`))) missing.push(`${id}/${beat.id}`);
      }
    }
    console.log('beats with choices not entered by a walk: ' + (missing.join(', ') || 'none'));
    expect(missing.length).toBeLessThan(40);
  });
});

// ---------------------------------------------------------------------------------------------------------------
describe('The rhythm of the chapter', () => {
  it('every turn offers at least three interactions and requires at least one', () => {
    for (const slot of ['4.1', '4.2', '4.3'] as const) {
      const game = startOf(slot);
      const scenes = game.availableScenes();
      expect(scenes.length, slot).toBeGreaterThanOrEqual(3);
      expect(scenes.some(scene => game.isRequired(scene)), slot).toBe(true);
    }
  });

  it('the tax reform is the required decision of 4.2', () => {
    const game = startOf('4.2');
    expect(game.isRequired(game.scene('p3-tax-reform')!)).toBe(true);
  });
});

describe('4.1 The bench round and the drafting table', () => {
  it('Lucas and Vando sit for the Capital Party, and what Lara refuses them becomes the charge', () => {
    const game = startOf('4.1');
    const f = flagsOf(game);
    f['bench_debt.cp'] = 'deal'; f['bench_debt.opp'] = 'money'; f['bond.lucas'] = 1;
    const struct = game.state.compass.STRUCT;
    const r = play(game, 'p2-reform-push', [/caio\. your party/i, /bring in the capital party/i, /treasury cannot give up/i, /let's talk about what/i, /takes no position/i]);
    expect(r.heard).toMatch(/Lucas Belzens: We spoke at the dinner/);
    expect(r.heard).toMatch(/Vando Trembolo: My people voted for your budget.*keep your end of the bargain/);
    expect(r.heard).toMatch(/Caio Mertens: .*still paying him back for the budget/);
    expect(f['rival.lucas.charge']).toBe('taxes');
    expect(game.state.actors.cp!.base.capacity).toBe(54);
    expect(f.reform_position).toBe(2);
    expect(game.state.compass.STRUCT).toBe(struct + 1);
  });

  it('conceding retention costs the Capital Party its charge', () => {
    const game = startOf('4.1');
    play(game, 'p2-reform-push', [/bring in the capital party/i, /retention goes in/i, /let's talk about what/i]);
    expect(flagsOf(game)['rival.lucas.charge']).toBe('none');
    expect(game.state.actors.cp!.base.capacity).toBe(46);
  });

  it('each clause area marks her once, however often the clause is refiled', () => {
    const game = startOf('4.1');
    const struct = game.state.compass.STRUCT;
    play(game, 'term-pec-draft', [/keep the current distribution/i, /take up the veto/i, /veto on separable lines/i, /take up the veto/i, /senate override/i,
      /take up temporary orders/i, /end temporary orders/i, /file this draft/i]);
    const f = flagsOf(game);
    expect(f.pec_veto).toBe('restricted');
    expect(f.pec_emergency).toBe('restricted');
    // the veto on separable lines marked her (+1); the second filing in the same area did not; ending the orders is -2
    expect(game.state.compass.STRUCT).toBe(struct + 1 - 2);
    expect(f.pec_ready).toBe(true);
  });

  it('equalization moves her toward welfare, seats by output away from it, and the current rules move nothing', () => {
    const quiet = startOf('4.1');
    const compass = { ...quiet.state.compass };
    play(quiet, 'term-pec-draft', [/keep the current distribution/i, /take up local powers/i, /keep the current rule/i, /file this draft/i]);
    expect(quiet.state.compass).toEqual(compass);
    const game = startOf('4.1');
    const welf = game.state.compass.WELF;
    play(game, 'term-pec-draft', [/weight the senate by gdp/i, /take up state finance/i, /protect equalization/i, /file this draft/i]);
    expect(game.state.compass.WELF).toBe(welf);   // -1 for the seats, +1 for the payments
    expect(flagsOf(game).pec_representation).toBe('output');
  });

  it('Mertens holds her to what she told the Capital Party an hour earlier', () => {
    const game = startOf('4.1');
    flagsOf(game)['rival.lucas.charge'] = 'none';
    const r = play(game, 'term-pec-draft', [/keep the current distribution/i, /take up state finance/i, /keep the current rule/i, /file this draft/i]);
    expect(r.heard).toMatch(/You told Trembolo retention would be in the text/);
  });
});

describe('4.1 The equipment register: the first officers\' warning', () => {
  const calm = (game: Game) => { const f = flagsOf(game); f.jaguars_defunded = false; f['budget.defense'] = 'low'; f.files_petition = 2; game.state.actors.armed_forces!.loyalty = 1; f.cartels_provoked = false; };

  it('with no cause Voss says the barracks are quiet and asks nothing', () => {
    const game = startOf('4.1');
    calm(game);
    const r = play(game, 'institution-defense-report');
    expect(r.heard).toMatch(/barracks are quiet/);
    expect(r.heard).not.toMatch(/who still speaks for them/);
    expect(flagsOf(game).command_warning).toBeUndefined();
  });

  it('a disbanded Guard, a cut total or the petition received in person each bring the warning', () => {
    for (const cause of ['guard', 'cut', 'petition'] as const) {
      const game = startOf('4.1');
      calm(game);
      const f = flagsOf(game);
      if (cause === 'guard') f.jaguars_defunded = true;
      if (cause === 'cut') f['budget.defense'] = 'cut';
      if (cause === 'petition') f.files_petition = 1;
      const r = play(game, 'institution-defense-report');
      expect(r.heard, cause).toMatch(/who still speaks for them/);
      expect(r.heard, cause).toMatch(cause === 'guard' ? /Guard was disbanded/ : cause === 'cut' ? /Defense total was cut/ : /received the families/);
      // the first answer only hears him: no assurance is written
      expect(f.command_warning).toBe('heard');
      expect(f.command_assured).toBeUndefined();
    }
  });

  it('an assurance writes the seed the barracks meter will read; refusing moves her to the civil side', () => {
    const assured = startOf('4.1');
    calm(assured); flagsOf(assured).jaguars_defunded = true;
    const force = assured.state.compass.FORCE;
    play(assured, 'institution-defense-report', [/line is restored/i]);
    expect(flagsOf(assured).command_assured).toBe(true);
    expect(flagsOf(assured).command_warning).toBe('assured');
    expect(assured.state.compass.FORCE).toBe(force + 1);
    const met = startOf('4.1');
    calm(met); flagsOf(met).jaguars_defunded = true;
    const pt = met.state.resources.PT;
    play(met, 'institution-defense-report', [/invite the chiefs to lunch/i]);
    expect(flagsOf(met).command_assured).toBe(true);
    expect(met.state.resources.PT).toBe(pt - 1);
    const refused = startOf('4.1');
    calm(refused); flagsOf(refused).jaguars_defunded = true;
    play(refused, 'institution-defense-report', [/the budget stands/i]);
    expect(flagsOf(refused).command_assured).toBeUndefined();
    expect(flagsOf(refused).command_warning).toBe('refused');
    expect(refused.state.compass.FORCE).toBe(force - 1);
  });

  it('a president who provoked the cartels is asked about the detail at the Residence', () => {
    const game = startOf('4.1');
    calm(game); flagsOf(game).cartels_provoked = true; flagsOf(game).jaguars_defunded = true;
    const fc = game.state.resources.FC;
    const r = play(game, 'institution-defense-report', [/reinforce the detail/i]);
    expect(r.heard).toMatch(/Federal Police Chief: The same car/);
    expect(flagsOf(game).protection_reinforced).toBe(true);
    expect(game.state.resources.FC).toBeCloseTo(fc - 4, 5);
  });
});

describe('4.1 The works and the list', () => {
  const signedWorks = (picks: typeof mine) => {
    const game = startOf('4.1', { control: { project1: 'private' }, picks: { ...picks,
      'term-award-1-1': [/cleared yard|full yard|survey road/i],
      'term-award-1-4': [/existing yard/i],
      'term-award-1-6': [/lower blocks/i],
    } });
    expect(available(game, 'p3-project-incident')).toBe(true);
    return game;
  };

  it('under an explicit calm the mine pays a toll, and stopping it ends the calm', () => {
    const toll = signedWorks(mine);
    flagsOf(toll).cartel_accommodation = 2;
    const r = play(toll, 'p3-project-incident', [/leave it\. the road/i]);
    expect(r.heard).toMatch(/pays a fee at the second bridge/);
    expect(flagsOf(toll).cartel_toll).toBe(true);
    expect(flagsOf(toll).cartel_accommodation).toBe(2);
    const stop = signedWorks(mine);
    flagsOf(stop).cartel_accommodation = 2;
    const force = stop.state.compass.FORCE;
    play(stop, 'p3-project-incident', [/stop the payments/i]);
    expect(flagsOf(stop).cartel_toll).toBeUndefined();
    expect(flagsOf(stop).cartel_accommodation).toBe(1);
    expect(flagsOf(stop).cartels_provoked).toBe(true);
    expect(stop.state.compass.FORCE).toBe(force + 1);
  });

  it('without that calm the machines burn, and the contractor\'s arrangement is the toll', () => {
    const game = signedWorks(mine);
    flagsOf(game).cartel_accommodation = 0; flagsOf(game).contractor = 1;
    const r = play(game, 'p3-project-incident', [/come to an arrangement locally/i]);
    expect(r.heard).toMatch(/burned two of the road crew's machines/);
    expect(flagsOf(game).cartel_toll).toBe(true);
  });

  it('the sewer line asks who keeps the night: a police post, the neighbourhood\'s office, or nobody', () => {
    for (const [label, post, force] of [[/police escort/i, 'police', 1], [/give the association its office/i, 'community', -1]] as const) {
      const game = signedWorks(sewer);
      const before = { force: game.state.compass.FORCE, fc: game.state.resources.FC };
      const r = play(game, 'p3-project-incident', [/the government pays for the houses now/i, label]);
      expect(r.heard).toMatch(/Marco Prestes signed the letter/);
      expect(flagsOf(game).periphery_security).toBe(true);
      expect(flagsOf(game).periphery_post).toBe(post);
      expect(game.state.compass.FORCE).toBe(before.force + force);
      expect(game.state.resources.FC).toBeCloseTo(before.fc - 10 - 5, 5);
      // the post is a term of the strike meter
      const withPost = crisisPressure(game.state, strikes());
      flagsOf(game).periphery_security = false;
      expect(crisisPressure(game.state, strikes())).toBeCloseTo(withPost + 1, 5);
    }
    const none = signedWorks(sewer);
    play(none, 'p3-project-incident');
    expect(flagsOf(none).periphery_security).toBeUndefined();
  });

  it.each([
    [4, /compensate the families/i, 'compensation', 'n41-voice-bridge'],
    [6, /the government pays/i, 'advance', 'n41-voice-trench'],
    [6, /keep it quiet/i, 'hushed', undefined],
    [1, /pause the road/i, undefined, 'n41-canopy-road'],
    [1, /federal police on the road/i, undefined, 'n41-canopy-yard'],
  ] as const)('covers the signed works and respects a withheld report (%s, %s)', (id, reply, action, item) => {
    const game = signedWorks(id === 1 ? mine : id === 4 ? rail : sewer);
    Object.assign(game.state.flags, { cartel_accommodation: 0, ibira_consent_breach: id === 1 });
    game.state.resources.FC = 50;
    expect(game.state.flags.project1_awarded).toBe(id);
    play(game, 'p3-project-incident', [reply]);
    expect(game.state.flags.works_incident_response).toBe(action);
    const ids = game.collectEdition().papers.flatMap(p => p.items.map(i => i.id));
    expect(ids.filter(id => /^n41-(voice-(bridge|trench)|canopy-(road|yard))$/.test(id))).toEqual(item ? [item] : []);
  });

  it.each([
    [1, 'passed', 'c3t1-ledger-tax-1'], [1, 'watered', 'n42-ledger-tax-amended-1'],
    [2, 'passed', 'c3t1-ledger-tax-2'], [2, 'watered', 'n42-ledger-tax-amended-2'],
    [3, 'passed', 'c3t1-ledger-tax-3'], [3, 'watered', 'n42-ledger-tax-amended-3'],
    [2, 'failed', 'n42-ledger-tax-failed'], [0, 'none', 'c3t1-ledger-tax-none'],
  ] as const)('prints one Ledger account of tax direction %s and result %s', (direction, result, report) => {
    const game = Game.newGame(content);
    Object.assign(game.state, { chapter: 4, turn: 2 });
    Object.assign(game.state.flags, { tax_direction: direction, 'vote.tax_reform': result,
      tax_reformed: ['passed', 'watered'].includes(result) ? direction : undefined, tax_failed: result === 'failed' });
    const ids = game.collectEdition().papers.flatMap(p => p.items.map(i => i.id));
    expect(ids.filter(id => id.includes('ledger-tax-'))).toEqual([report]);
  });

  it.each([1, 2, 3, 4])('publishes a January position only with permission (%s)', stance => {
    for (const permission of [false, true]) {
      const game = Game.newGame(content);
      Object.assign(game.state, { chapter: 2, turn: 2 });
      Object.assign(game.state.flags, { reform_stance: stance, reform_stance_public: permission });
      const reports = game.collectEdition().papers.flatMap(p => p.items).filter(i => i.id.startsWith('c2t2-ledger-reform-'));
      expect(reports).toHaveLength(permission ? 1 : 0);
    }
  });

  it.each([
    ['avros', 'accepted'], ['avros', 'care'], ['corvel', 'accepted'], ['corvel', 'care'],
  ] as const)('keeps the payer and recipient straight at Justice and in the press (%s, %s)', (source, purpose) => {
    const game = Game.newGame(content);
    Object.assign(game.state.flags, { anticorruption_formed: true, lara_benefit: purpose === 'care' ? 1 : 2, lara_offer_from: source, lara_offer: purpose });
    Object.assign(game.state, { chapter: 6, turn: 1 });
    const file = play(game, 'term-files-reckoning', [/heard enough/i, /say nothing/i, /give the department/i]);
    Object.assign(game.state, { chapter: 7, turn: 1 });
    const press = play(game, 'term-record-review', [/no comment/i]);
    for (const response of [file, press]) {
      expect(response.heard).toMatch(source === 'corvel' ? /Corvel/i : /cousin/i);
      expect(response.heard).toMatch(purpose === 'care' ? /mother's care/i : /payment (to you|you received)/i);
      if (purpose === 'care') expect(response.heard).not.toMatch(/payment (to you|you received)/i);
    }
  });

  it('Kesht names the Piranhas; the port director and the file on Avros appear only on their routes', () => {
    const game = startOf('4.1');
    const f = flagsOf(game);
    f.informants = 1; f.port_appointed = 'opp'; f['initiative.domestic_monitoring'] = true;
    const struct = game.state.compass.STRUCT, corruption = Number(f.corruption ?? 0);
    const r = play(game, 'institution-kesht-referral', [/review the material/i, /move him, quietly/i, /give it to me/i]);
    expect(r.heard).toMatch(/paid by the Blue Piranhas/);
    expect(f.kesht_review_action).toBe('review');
    expect(f.port_director_moved).toBe(true);
    expect(f.kesht_avros_file).toBe(true);
    expect(Number(f.corruption)).toBe(corruption + 1);
    expect(game.state.compass.STRUCT).toBe(struct + 1);
    const plain = startOf('4.1');
    Object.assign(flagsOf(plain), { informants: 3, port_appointed: 'merit', 'initiative.domestic_monitoring': false });
    const p = play(plain, 'institution-kesht-referral');
    expect(p.offered.join(' | ')).not.toMatch(/director stays|give it to me/i);
  });

  it('after Salgado has gone the acting minister sits in her chair', () => {
    const game = startOf('4.1');
    Object.assign(flagsOf(game), { informants: 1, salgado_resigned: true });
    const r = play(game, 'institution-kesht-referral', [/review the material/i]);
    expect(r.heard).toMatch(/Acting Justice Minister:/);
    expect(r.heard).not.toMatch(/Renata Salgado:/);
  });
});

describe('4.2 The Federation collects', () => {
  it('is offered at 4.2 and still at 4.3, and Pryce reads back the tone of 3.1', () => {
    expect(available(startOf('4.1'), 'power-pryce-return')).toBe(false);
    expect(available(startOf('4.2'), 'power-pryce-return')).toBe(true);
    expect(available(startOf('4.3', { skip: ['power-pryce-return'] }), 'power-pryce-return')).toBe(true);
    expect(available(startOf('5.1', { skip: ['power-pryce-return'] }), 'power-pryce-return')).toBe(false);
    const hostile = startOf('4.2', { picks: { 'p2-pryce': [/here is our position/i, /on its own terms/i] } });
    expect(play(hostile, 'power-pryce-return').heard).toMatch(/I passed that on exactly/);
    const auction = startOf('4.2', { picks: { 'p2-pryce': [/here is our position/i, /talk to everyone/i] } });
    expect(play(auction, 'power-pryce-return').heard).toMatch(/I have come to bid/);
  });

  it('a refusal costs the trade preferences once, and Aroun says so before the answer', () => {
    const game = startOf('4.2');
    const trade = game.state.countries.federation!.trade, iden = game.state.compass.IDEN;
    const r = play(game, 'power-pryce-return', [/heard the list/i, /not on the agenda of your congress/i]);
    expect(r.heard).toMatch(/Celeste Aroun: Before you answer\. If the review goes against us the preferences end/);
    expect(r.heard).toMatch(/Zharan's envoy is next/);
    const f = flagsOf(game);
    expect(f.pryce_position).toBe('refuse');
    expect(f.pryce_refused).toBe(true);
    expect(f.federation_preferences_cut).toBe(true);
    expect(game.state.countries.federation!.trade).toBeCloseTo(trade * (1 - CHAPTER_FOUR_TUNING.preferenceCut), 5);
    expect(game.state.compass.IDEN).toBe(iden + 1);
    applyPreferenceCut(game.state);
    expect(game.state.countries.federation!.trade).toBeCloseTo(trade * (1 - CHAPTER_FOUR_TUNING.preferenceCut), 5);
    expect(game.collectEdition().papers.flatMap(p => p.items.map(i => i.id))).toContain('c4-dispatch-preferences');
  });

  it('the bargain costs standing abroad and keeps the preferences; conceding is read at home', () => {
    const bargain = startOf('4.2');
    const epi = bargain.state.resources.EPI, compass = { ...bargain.state.compass };
    play(bargain, 'power-pryce-return', [/heard the list/i, /a trade\. your congress/i]);
    expect(flagsOf(bargain).pryce_bargain).toBe(true);
    expect(flagsOf(bargain).pryce_position).toBe('bargain');
    expect(bargain.state.resources.EPI).toBe(epi - 1);
    expect(bargain.state.compass).toEqual(compass);
    expect(flagsOf(bargain).federation_preferences_cut).toBeUndefined();
    const concede = startOf('4.2');
    play(concede, 'power-pryce-return', [/heard the list/i, /partner of the federation/i]);
    expect(flagsOf(concede).pryce_position).toBe('concede');
    expect(concede.state.compass.IDEN).toBe(compass.IDEN - 1);
    expect(flagsOf(concede).federation_preferences_cut).toBeUndefined();
  });

  it('unplayed, the Federation acts on what it heard: the cut falls only after a hostile tone', () => {
    const skip = ['power-pryce-return'];
    const hostile = startOf('5.1', { skip, picks: { 'p2-pryce': [/here is our position/i, /on its own terms/i] } });
    expect(flagsOf(hostile).pryce_position).toBe('unanswered');
    expect(flagsOf(hostile).federation_preferences_cut).toBe(true);
    const friendly = startOf('5.1', { skip, picks: { 'p2-pryce': [/here is our position/i, /important partner/i], 'p2-fund-mission': [/i'll give you our position/i, /credible plan/i] } });
    expect(flagsOf(friendly).pryce_position).toBe('unanswered');
    expect(flagsOf(friendly).federation_preferences_cut).toBeUndefined();
    const fund = startOf('5.1', { skip, picks: { 'p2-pryce': [/here is our position/i, /important partner/i], 'p2-fund-mission': [/i'll give you our position/i, /decide what is good for kunasai first/i] } });
    expect(flagsOf(fund).federation_preferences_cut).toBe(true);
  });

  it('the ore is asked only where the mine is a project, and its first refusal is the concession', () => {
    const noMine = startOf('4.2', { picks: rail });
    expect(play(noMine, 'power-pryce-return').offered.join(' | ')).not.toMatch(/start with the ore/i);
    const game = startOf('4.2', { picks: mine });
    const before = { ...game.state.compass };
    const r = play(game, 'power-pryce-return', [/start with the ore/i, /first refusal on the next ore contract/i]);
    expect(r.taken.join(' | ')).toMatch(/first refusal/i);
    expect(flagsOf(game).export_agreement).toBe('concession');
    expect(game.state.compass.IDEN).toBe(before.IDEN - 1);
    expect(game.state.compass.ECON).toBe(before.ECON - 1);
  });

  it('security cooperation is one flag per power, and the Tarev stance is written once', () => {
    const full = startOf('4.2');
    const capacity = full.state.actors.cartels!.base.capacity, force = full.state.compass.FORCE;
    play(full, 'power-pryce-return', [/the river/i, /the joint post, and extradition/i]);
    expect(flagsOf(full)['security_coop.federation']).toBe('full');
    expect(flagsOf(full).tarev_stance).toBe('federation');
    expect(full.state.actors.cartels!.base.capacity).toBeCloseTo(capacity - 4, 5);
    expect(full.state.compass.FORCE).toBe(force + 1);
    const limited = startOf('4.2');
    flagsOf(limited).tarev_stance = 'joint';
    play(limited, 'power-pryce-return', [/the river/i, /intelligence only/i]);
    expect(flagsOf(limited)['security_coop.federation']).toBe('limited');
    expect(flagsOf(limited).tarev_stance).toBe('joint');
  });

  it('the technology package is hidden from a president who funds research, and once a partner exists', () => {
    const research = startOf('4.2');
    flagsOf(research)['initiative.higher_ed'] = true;
    expect(play(research, 'power-pryce-return').offered.join(' | ')).not.toMatch(/technology package/i);
    const partner = startOf('4.2');
    Object.assign(flagsOf(partner), { 'initiative.higher_ed': false, strawberry_research: false, tech_partner: 'veldmoor' });
    expect(play(partner, 'power-pryce-return').offered.join(' | ')).not.toMatch(/technology package/i);
    const game = startOf('4.2');
    Object.assign(flagsOf(game), { 'initiative.higher_ed': false, strawberry_research: false });
    play(game, 'power-pryce-return', [/the technology package/i, /we'll sign the package/i]);
    expect(flagsOf(game).tech_partner).toBe('federation');
  });
});

describe('4.2 The Academy\'s terms', () => {
  const clean = (game: Game, extra: Record<string, unknown> = {}) => Object.assign(flagsOf(game), { files_shelved: false, taua_forced: false, cartel_toll: false, cartel_accommodation: 0, cartel_line: 'quiet', tech_partner: undefined, ...extra });

  it('with a clean record the envoy objects to nothing and the academy brings its own technology', () => {
    const game = startOf('4.2');
    clean(game, { veldmoor_exchange: 'accepted' });
    const iden = game.state.compass.IDEN;
    const r = play(game, 'diplomacy-veldmoor-academy', [/accept the academy/i]);
    expect(r.heard).toMatch(/Our twenty have been in Veldmoor for a year/);
    expect(r.heard).not.toMatch(/Academy's council/);
    expect(flagsOf(game).veldmoor_terms).toBe('academy');
    expect(flagsOf(game).tech_partner).toBe('veldmoor');
    expect(game.state.compass.IDEN).toBe(iden - 1);
  });

  it('names one decision of hers as its doubt, and takes her word if she answers it', () => {
    for (const [flag, value, objection, line] of [['files_shelved', true, 'files', /families' petition/], ['taua_forced', true, 'taua', /Tauá Hills went ahead/], ['cartel_toll', true, 'cartels', /an arrangement exists/]] as const) {
      const game = startOf('4.2');
      clean(game, { [flag]: value });
      const r = play(game, 'diplomacy-veldmoor-academy', [/council's doubt is fair/i]);
      expect(r.heard, flag).toMatch(line);
      expect(flagsOf(game).veldmoor_objection).toBe(objection);
      expect(flagsOf(game).veldmoor_condition).toBe(objection);
      expect(flagsOf(game).veldmoor_terms).toBe('academy');
    }
  });

  it('with two doubts the Academy withdraws the joint programme and only the places remain', () => {
    const game = startOf('4.2');
    clean(game, { files_shelved: true, taua_forced: true });
    const r = play(game, 'diplomacy-veldmoor-academy');
    expect(r.heard).toMatch(/withdraws the joint programme/);
    expect(r.offered.join(' | ')).not.toMatch(/accept the academy|doubt is fair/i);
    expect(flagsOf(game).veldmoor_terms).toBe('places');
  });

  it('declining is a position; unplayed, the letter stays unanswered', () => {
    const game = startOf('4.2');
    clean(game, { veldmoor_exchange: 'declined' });
    const iden = game.state.compass.IDEN;
    const r = play(game, 'diplomacy-veldmoor-academy', [/set their own rules/i]);
    expect(r.heard).toMatch(/declined twenty places/);
    expect(flagsOf(game).veldmoor_terms).toBe('declined');
    expect(game.state.compass.IDEN).toBe(iden + 1);
    const skipped = startOf('5.1', { skip: ['diplomacy-veldmoor-academy'] });
    expect(flagsOf(skipped).veldmoor_terms).toBeUndefined();
    expect(flagsOf(skipped).veldmoor_unanswered).toBe(true);
  });
});

describe('4.2 The port table', () => {
  const kitchen = (label: RegExp, table: RegExp[] | 'skip', extra: Route = {}): Route => ({
    ...extra, skip: table === 'skip' ? ['region-ibicui-port-gate'] : [],
    picks: { ...rail, 'p3-marco': [/here's what i can do now/i, label], ...(table === 'skip' ? {} : { 'region-ibicui-port-gate': table }), ...extra.picks },
  });
  const firedAt = (trace: ReturnType<typeof runRoute>) => playedAt(trace, 'p3-crisis-strikes');

  it('a lever of 3.1 holds for five turns: the table opens at 4.2 and the lever runs out during 4.3', () => {
    expect(COURSE_TUNING.leverTurns).toBe(5);
    const game = startOf('4.2', kitchen(/temporary housing/i, 'skip'));
    expect(Number(flagsOf(game).strike_palliatives_until)).toBe(game.state.turnIndex + 1);
    expect(available(game, 'region-ibicui-port-gate')).toBe(true);
    // the warning comes from a person two turns before the expiry (labour review, round 2, T4)
    const note = content.popups.find(r => r.id === 'm41-port-season')!;
    expect(note.text).toMatch(/Dorival Sena.*ends this season/);
  });

  it('a president who stays away from the table sees the port stop, and the table reopens for the strike', () => {
    const away = runRoute({ ...kitchen(/temporary housing/i, 'skip'), until: 5.2 });
    expect(flagsOf(away.game).crisis_strikes).toBe(true);
    // the lever runs out at the end of 4.3; one crisis a turn, so on this route the port stops a turn after the impasse
    expect(['5.1', '5.2']).toContain(firedAt(away));
    // every strike has a scene that settles it: the turn after the crisis the strike face is on the map
    expect(available(away.game, 'region-ibicui-port-gate')).toBe(true);
    const r = play(away.game, 'region-ibicui-port-gate');
    expect(flagsOf(away.game).port_table_face).toBe('strike');
    expect(r.offered.join(' | ')).toMatch(/put the settlement into the port's agreement|replace the decree|port is open and it stays open/i);
    expect(flagsOf(away.game).port_settlement).toBeDefined();
  });

  it('a signed form holds the port for the rest of the term', () => {
    for (const [lever, table, value] of [[/temporary housing/i, /tie the raises/i, 'indexed'], [/free meals/i, /a scale for the whole port/i, 'sectoral'], [/let the operators pay/i, /floor becomes the rule/i, 'wage_floor']] as const) {
      const trace = runRoute(kitchen(lever, [table]));
      const f = flagsOf(trace.game);
      expect(f.port_settlement, value).toBe(value);
      expect(f.port_table_face).toBe('contract');
      expect(f.crisis_strikes, value).toBeUndefined();
      expect(playedAt(trace, 'region-ibicui-port-gate')).toBe('4.2');
    }
  });

  it('the forms have owners: the Treasury behind a scale, the operators behind their floor, the workers behind nothing', () => {
    const play42 = (lever: RegExp, table: RegExp) => {
      const game = startOf('4.2', kitchen(lever, 'skip'));
      const before = { compass: { ...game.state.compass }, fc: game.state.resources.FC, meter: crisisPressure(game.state, strikes()) };
      const r = play(game, 'region-ibicui-port-gate', [table]);
      return { game, before, r, meter: crisisPressure(game.state, strikes()) };
    };
    const sectoral = play42(/temporary housing/i, /a scale for the whole port/i);
    expect(sectoral.r.heard).toMatch(/When the season ends we lose the housing and the bus/);
    expect(sectoral.game.state.resources.FC).toBeCloseTo(sectoral.before.fc - 12, 5);
    expect(sectoral.game.state.compass.ECON).toBe(sectoral.before.compass.ECON + 1);
    expect(sectoral.game.state.compass.WELF).toBe(sectoral.before.compass.WELF + 1);
    const indexed = play42(/temporary housing/i, /tie the raises/i);
    expect(indexed.game.state.compass).toEqual(indexed.before.compass);
    expect(indexed.game.state.resources.FC).toBeCloseTo(indexed.before.fc, 5);
    const floor = play42(/let the operators pay/i, /floor becomes the rule/i);
    expect(floor.r.heard).toMatch(/Lucia Brandt: My members have paid the floor/);
    expect(Number(flagsOf(floor.game).port_wage_floor_until)).toBe(999);
    const plain = play42(/temporary housing/i, /existing agreement stands/i);
    expect(flagsOf(plain.game).port_settlement).toBe('plain');
    expect(plain.game.state.compass.WELF).toBe(plain.before.compass.WELF - 1);
    // the existing agreement weighs against the port; a signed form weighs for it (opinions move the meter a little too)
    expect(plain.meter).toBeGreaterThan(plain.before.meter + 0.9);
    expect(indexed.meter).toBeLessThan(indexed.before.meter - 3.9);
  });

  it('keeping the existing agreement does not hold: the port stops and the same table settles it', () => {
    const trace = runRoute({ ...kitchen(/temporary housing/i, [/existing agreement stands/i, /put the settlement into the port's agreement/i]), until: 5.3 });
    const f = flagsOf(trace.game);
    expect(['5.1', '5.2']).toContain(firedAt(trace));
    expect(f.port_table_reopened).toBe(true);
    expect(trace.steps.filter(s => s.scene === 'region-ibicui-port-gate').map(s => s.at)[0]).toBe('4.2');
    expect(trace.steps.filter(s => s.scene === 'region-ibicui-port-gate')).toHaveLength(2);
    expect(f.port_table_face).toBe('strike');
    expect(f.port_settlement).toBe('strike_deal');
  });

  it('after a strike: a deal, a lapsed decree, or the line held', () => {
    const struck = (outcome: number, extra: Record<string, unknown> = {}) => {
      const game = startOf('4.2');
      Object.assign(flagsOf(game), { crisis_strikes: true, strike_outcome: outcome, 'initiative.labor_compact': false, marco_arrested: false, ...extra });
      return game;
    };
    const deal = struck(4, { strike_unresolved: true });
    const d = play(deal, 'region-ibicui-port-gate', [/put the settlement into the port's agreement/i]);
    expect(d.heard).toMatch(/Half the cranes are working/);
    expect(flagsOf(deal).port_settlement).toBe('strike_deal');
    expect(flagsOf(deal).strike_unresolved).toBe(false);
    expect(flagsOf(deal).ibicui_port_rota).toBe('pending');
    const lapse = struck(2);
    const welf = lapse.state.compass.WELF;
    const l = play(lapse, 'region-ibicui-port-gate', [/let the decree lapse/i]);
    expect(l.heard).toMatch(/good for ninety days/);
    expect(flagsOf(lapse).port_settlement).toBe('lapsed');
    expect(lapse.state.compass.WELF).toBe(welf - 1);
    const replaced = struck(2);
    const fc = replaced.state.resources.FC;
    play(replaced, 'region-ibicui-port-gate', [/replace the decree/i]);
    expect(flagsOf(replaced).port_settlement).toBe('strike_deal');
    expect(replaced.state.resources.FC).toBeCloseTo(fc - 6, 5);
    const held = struck(4, { strike_unresolved: true });
    play(held, 'region-ibicui-port-gate', [/port is open and it stays open/i]);
    expect(flagsOf(held).port_settlement).toBe('held_out');
    expect(flagsOf(held).strike_unresolved).toBe(true);
    const folded = struck(1, { 'initiative.labor_compact': true });
    play(folded, 'region-ibicui-port-gate', [/fold their demands into the compact/i]);
    expect(flagsOf(folded).port_settlement).toBe('compact');
    expect(flagsOf(folded).compact_partner).toBe('delegates');
  });

  it('after force the forty-one files are on the table, and Marco is not in the room', () => {
    const forced = () => { const game = startOf('4.2'); Object.assign(flagsOf(game), { crisis_strikes: true, strike_outcome: 3, marco_arrested: true, 'initiative.labor_compact': false }); return game; };
    const kept = forced();
    const force = kept.state.compass.FORCE;
    const k = play(kept, 'region-ibicui-port-gate');
    expect(k.heard).not.toMatch(/Marco Prestes: /);
    expect(k.heard).toMatch(/Forty-one of ours are charged/);
    expect(flagsOf(kept).port_settlement).toBe('held_out');
    expect(flagsOf(kept).strike_amnesty).toBe(false);
    expect(kept.state.compass.FORCE).toBe(force + 2);
    const dropped = forced();
    play(dropped, 'region-ibicui-port-gate', [/port is open/i, /ask the prosecutor to withdraw/i]);
    expect(flagsOf(dropped).strike_amnesty).toBe(true);
    expect(flagsOf(dropped).marco_released).toBe(true);
    expect(dropped.state.compass.FORCE).toBe(force);
  });

  it('a decree nobody replaced lapses on the ninety-first day', () => {
    const game = startOf('4.2');
    const f = flagsOf(game);
    Object.assign(f, { crisis_strikes: true, strike_outcome: 2, strike_decree_due: game.state.turnIndex, port_settlement: undefined, port_table_face: undefined });
    chapterFourSkips(game.state);
    expect(f.port_settlement).toBeUndefined();
    f.strike_decree_due = game.state.turnIndex - 1;
    chapterFourSkips(game.state);
    expect(f.port_settlement).toBe('lapsed');
  });

  it('with the compact funded the table is the compact\'s: who signs, who is exempt, and whether to register now', () => {
    const table = (prefs: RegExp[]) => { const game = startOf('4.2'); Object.assign(flagsOf(game), { 'initiative.labor_compact': true, labor_compact: false, crisis_strikes: false }); return { game, r: play(game, 'region-ibicui-port-gate', prefs) }; };
    const now = table([/seat the port delegates/i, /give the small contractors their year/i, /register it now/i]);
    const f = flagsOf(now.game);
    expect(f.port_table_face).toBe('compact');
    expect(f.compact_partner).toBe('delegates');
    expect(f.compact_exemption).toBe(true);
    expect(f.labor_compact).toBe(true);
    expect(f.port_settlement).toBe('compact');
    const later = table([/the confederation signs/i]);
    expect(flagsOf(later.game).compact_partner).toBe('confederation');
    expect(flagsOf(later.game).labor_compact).toBe(false);
    expect(flagsOf(later.game).port_settlement).not.toBe('compact');
    const paused = table([/pause the talks/i]);
    expect(flagsOf(paused.game).compact_paused).toBe(true);
    const meter = crisisPressure(paused.game.state, strikes());
    flagsOf(paused.game).compact_paused = false;
    expect(crisisPressure(paused.game.state, strikes())).toBeCloseTo(meter - 1, 5);
  });

  it('with no lever, no compact and no strike it is the Sunday shift, and a temporary schedule settles nothing', () => {
    const game = startOf('4.2');
    Object.assign(flagsOf(game), { strike_palliatives: false, port_talks: false, port_settlement: undefined, 'initiative.labor_compact': false, crisis_strikes: false });
    const r = play(game, 'region-ibicui-port-gate');
    expect(r.heard).toMatch(/Sunday shift is still on the schedule/);
    expect(flagsOf(game).port_table_face).toBe('plain');
    expect(flagsOf(game).ibicui_port_rota).toBe('temporary');
    expect(flagsOf(game).port_settlement).toBeUndefined();
  });
});

describe('4.2 Katanaí General', () => {
  const visit = [/make time for me to go/i, /how are you feeling/i, /what will she need/i, /leave the arrangements with you/i];

  it('Lucas offers his family\'s physician: a kindness accepted is remembered, a curt refusal is not a bond', () => {
    const accepted = startOf('4.2');
    const compass = { ...accepted.state.compass };
    const r = play(accepted, 'p3-celia-ill', [...visit, /glad if she came/i]);
    expect(r.heard).toMatch(/Lucas Belzens: Madam President\. I heard this morning/);
    expect(flagsOf(accepted).lucas_favour).toBe('accepted');
    expect(flagsOf(accepted)['bond.lucas']).toBe(1);
    expect(accepted.state.compass).toEqual(compass);
    const declined = startOf('4.2');
    play(declined, 'p3-celia-ill', [...visit, /her doctors here have her/i]);
    expect(flagsOf(declined).lucas_favour).toBe('declined');
    expect(flagsOf(declined)['bond.lucas']).toBe(1);
    const refused = startOf('4.2');
    play(refused, 'p3-celia-ill', [...visit, /not a matter between our parties/i]);
    expect(flagsOf(refused).lucas_favour).toBe('refused');
    expect(flagsOf(refused)['bond.lucas']).toBeUndefined();
  });

  it('the pastor speaks the invitation at the bedside, and the answer moves her on the religious axis', () => {
    const first = startOf('4.2');
    flagsOf(first).promised_tabernacle_visit = false;
    const relig = first.state.compass.RELIG;
    const r = play(first, 'p3-celia-ill', [...visit, /spend a little longer/i, /i'll come\. put me at the back/i]);
    expect(r.heard).toMatch(/Pastor Ezequiel: Madam President\. The congregation has prayed/);
    expect(flagsOf(first).promised_tabernacle_visit).toBe(true);
    expect(first.state.compass.RELIG).toBe(relig + 1);
    const again = startOf('4.2');
    flagsOf(again).promised_tabernacle_visit = true; flagsOf(again).mother_asked_to_move = true;
    const a = play(again, 'p3-celia-ill', [...visit, /spend a little longer/i, /i'll come\. put me at the back/i]);
    expect(a.heard).toMatch(/In July you told your mother you would come/);
    expect(a.heard).toMatch(/you asked me in July to move in with you\. The answer is still no/);
    expect(again.state.compass.RELIG).toBe(relig);
    const secular = startOf('4.2');
    flagsOf(secular).promised_tabernacle_visit = true;
    play(secular, 'p3-celia-ill', [...visit, /spend a little longer/i, /does not attend one church's services/i]);
    expect(flagsOf(secular).promised_tabernacle_visit).toBe(false);
    expect(flagsOf(secular).tabernacle_visit_status).toBe(3);
    expect(secular.state.compass.RELIG).toBe(relig - 1);
  });

  it('a president who sends a message hears neither of them', () => {
    const game = startOf('4.2');
    const r = play(game, 'p3-celia-ill', [/ask my father to call/i]);
    expect(r.heard).not.toMatch(/Belzens|Ezequiel/);
    expect(flagsOf(game).lucas_favour).toBeUndefined();
  });
});

describe('4.2 The room at the community centre', () => {
  it('opens for a president who cut Health when the hall was promised a visit', () => {
    const game = startOf('4.2');
    Object.assign(flagsOf(game), { 'budget.health': 'cut', centre_audit_substantiated: false, promised_tabernacle_visit: true });
    game.state.actors.fff!.loyalty = -2;
    expect(available(game, 'party-fff-centre')).toBe(true);
    flagsOf(game).promised_tabernacle_visit = false;
    expect(available(game, 'party-fff-centre')).toBe(false);
  });

  it('Muul answers for the Archbishop\'s lunch', () => {
    const state = startOf('4.2');
    Object.assign(flagsOf(state), { holy_visit: 'state', communion_kitchens: 'offered' });
    const r = play(state, 'party-fff-centre', [/finish the meeting/i]);
    expect(r.heard).toMatch(/whether the Republic receives only one church/);
    expect(r.heard).toMatch(/We ask for the same register/);
    const secular = startOf('4.2');
    Object.assign(flagsOf(secular), { holy_visit: 'declined', communion_kitchens: 'state' });
    expect(play(secular, 'party-fff-centre', [/finish the meeting/i]).heard).toMatch(/feeding people is the state's work/);
  });

  it('the Front\'s price is one fact: a grant for its centres, or open rules that Muul can defend', () => {
    const grant = startOf('4.2');
    play(grant, 'party-fff-centre', [/discuss the fff's legislative proposal/i, /costed grant in the legislative agreement/i, /finish the meeting/i]);
    expect(flagsOf(grant).fff_deal).toBe('grant');
    expect(flagsOf(grant).muul_bridge_possible).toBeUndefined();
    const open = startOf('4.2');
    play(open, 'party-fff-centre', [/discuss the fff's legislative proposal/i, /any eligible provider/i, /finish the meeting/i]);
    expect(flagsOf(open).fff_deal).toBe('open_rules');
    expect(flagsOf(open).muul_bridge_possible).toBe(true);
    const separate = startOf('4.2');
    const relig = separate.state.compass.RELIG;
    play(separate, 'party-fff-centre', [/discuss the fff's legislative proposal/i, /keep the grant and the bill separate/i, /finish the meeting/i]);
    expect(flagsOf(separate).fff_deal).toBeUndefined();
    expect(separate.state.compass.RELIG).toBe(relig - 1);
  });

  it.each([
    [/costed grant/i, 'grant', 1],
    [/any eligible provider/i, 'open_rules', 0],
    [/keep the grant/i, undefined, -1],
  ] as const)('keeps the same bargain when the kitchen schedule comes back (%s)', (pick, deal, shift) => {
    const game = startOf('4.2');
    Object.assign(flagsOf(game), { communion_service_decision: 3, communion_service_revised_ready: true });
    const before = game.state.compass.RELIG;
    play(game, 'party-fff-service-reply', [/approve the revised/i, pick]);
    expect(flagsOf(game).fff_deal).toBe(deal);
    expect(Boolean(flagsOf(game).muul_bridge_possible)).toBe(deal === 'open_rules');
    expect(game.state.compass.RELIG).toBe(before + shift);
  });

  it('paying the parishes\' kitchens first is a religious choice the Front resents', () => {
    const game = startOf('4.2');
    Object.assign(flagsOf(game), { communion_kitchens_offered: true });
    const relig = game.state.compass.RELIG, fff = game.state.actors.fff!.loyalty;
    const r = play(game, 'party-fff-centre', [/consider the communion's service proposal/i, /approve the eligible service agreement/i, /finish the meeting/i]);
    expect(r.heard).toMatch(/Archbishop's kitchens open before ours/);
    expect(flagsOf(game).communion_service_decision).toBe(1);
    expect(game.state.compass.RELIG).toBe(relig + 1);
    expect(game.state.actors.fff!.loyalty).toBe(fff - 2);
  });
});

describe('4.3 The quiet evening', () => {
  const evening = (flags: Record<string, unknown>, prefs: RegExp[]) => {
    const game = startOf('4.3');
    Object.assign(flagsOf(game), { contractor: 0, port_appointed: 'merit', term_districts: undefined, amendments: 0, corruption: 0, lara_benefit: 0, lara_course: 'open', bench_debt: undefined, ...flags });
    return { game, r: play(game, 'p3-year-end', prefs) };
  };

  it('the offer comes from Avros while he leads the bench, from Corvel when he is gone, and from nobody otherwise (D1)', () => {
    const gone = evening({ avros_charged: true, avros_outcome: 1 }, [/read it to me/i]);
    expect(gone.r.heard).not.toMatch(/Senator Avros's office|Corvel Consortium|old firm/);
    expect(flagsOf(gone.game).lara_offer).toBeUndefined();
    const avros = evening({ avros_charged: undefined, avros_outcome: undefined }, []);
    expect(avros.r.heard).toMatch(/From Senator Avros's office/);
    expect(flagsOf(avros.game).lara_offer_from).toBe('avros');
    // the first answer declines and nothing more
    expect(flagsOf(avros.game).lara_offer).toBe('declined');
    expect(Number(flagsOf(avros.game).lara_benefit ?? 0)).toBe(0);
    const corvel = evening({ avros_charged: true, avros_outcome: 1, contractor: 1 }, []);
    expect(corvel.r.heard).toMatch(/From a director at the Corvel Consortium/);
    expect(flagsOf(corvel.game).lara_offer_from).toBe('corvel');
  });

  it('the letter comes before the reading, so Amanda reads the answer', () => {
    const { game, r } = evening({ corruption: 1, personal_balance: 6, path_hold: 0, path_harden: 0, path_corrupt: 0, avros_charged: undefined, avros_outcome: undefined }, [/tell him i accept/i, /read it to me/i, /keep writing everything/i]);
    const f = flagsOf(game);
    expect(f.lara_offer).toBe('accepted');
    expect(f.lara_benefit).toBe(2);
    expect(f.personal_balance).toBe(16);
    expect(r.heard.indexOf("From Senator Avros's office")).toBeLessThan(r.heard.indexOf("Do you want to hear what I've written down"));
    expect(r.heard).toMatch(/You've made a lot of arrangements/);
    expect(r.heard).toMatch(/The last one is tonight's/);
    expect(f.amanda_reading).toBe('corrupt');
    expect(f.amanda_record).toBe('full');
    // and the course follows as soon as the scene ends: her own gain weighs double
    expect(f.lara_course).toBe('corrupt');
  });

  it('sending the letter to Justice is a line held; paying for the care is a smaller gain of her own', () => {
    const reported = evening({ avros_charged: undefined, avros_outcome: undefined }, [/send the letter to justice/i]);
    expect(flagsOf(reported.game).lara_offer).toBe('reported');
    const care = evening({ avros_charged: undefined, avros_outcome: undefined }, [/pay for my mother's care/i]);
    expect(flagsOf(care.game).lara_offer).toBe('care');
    expect(flagsOf(care.game).lara_benefit).toBe(1);
    expect(flagsOf(care.game).celia_private_care_paid).toBe(true);
  });

  it('Amanda says which course she sees', () => {
    expect(evening({ lara_course: 'hold' }, [/read it to me/i]).r.heard).toMatch(/You've said no more often than yes/);
    expect(evening({ lara_course: 'harden' }, [/read it to me/i]).r.heard).toMatch(/stopped asking me what I think/);
    expect(evening({ lara_course: 'corrupt' }, [/read it to me/i]).r.heard).toMatch(/a lot of arrangements/);
    const open = evening({ lara_course: 'open', promised_no_hunger: true }, [/read it to me/i, /some things don't need to be in it/i]);
    expect(open.r.heard).toMatch(/promise you'd kept.*things you'd done halfway/);
    expect(open.r.heard).toMatch(/Nobody in Mognagna will go hungry/);
    expect(flagsOf(open.game).amanda_record).toBe('partial');
    const asked = evening({ lara_course: 'hold' }, [/read it to me/i, /why do you keep it/i]);
    expect(asked.r.heard).toMatch(/what you knew on a particular morning.*only person I show it to/);
    expect(flagsOf(asked.game).amanda_record).toBe('asked');
    // not asking leaves the notebook as it is
    expect(flagsOf(evening({}, []).game).amanda_record).toBeUndefined();
  });

  it('Mertens says the benches will collect', () => {
    expect(evening({ 'bench_debt.any': true }, []).r.heard).toMatch(/They will collect before the final allocation/);
  });
});

describe('4.3 Zharan\'s berth', () => {
  it('needs the meeting of 3.1, and Sadrah has read what was said to Pryce', () => {
    const game = startOf('4.3');
    expect(available(game, 'power-sadrah-port')).toBe(true);
    expect(available(startOf('4.2'), 'power-sadrah-port')).toBe(false);
    expect(available(startOf('4.3', { skip: ['p2-sadrah'] }), 'power-sadrah-port')).toBe(false);
    for (const [position, line] of [['concede', /Partners of the Federation also need ports/], ['refuse', /went home with nothing/], ['bargain', /We admire a good trade/]] as const) {
      const g = startOf('4.3');
      flagsOf(g).pryce_position = position;
      expect(play(g, 'power-sadrah-port').heard, position).toMatch(line);
    }
  });

  it('one answer on the port: a berth, a thirty-year lease, or not this year', () => {
    const berth = startOf('4.3');
    const epi = berth.state.resources.EPI, compass = { ...berth.state.compass };
    const b = play(berth, 'power-sadrah-port', [/and the port/i, /one berth, on commercial terms/i]);
    expect(b.heard).toMatch(/Celeste Aroun: Thirty years.*lease is still running/);
    expect(flagsOf(berth).zharan_port).toBe('berth');
    expect(berth.state.resources.EPI).toBe(epi - 1);
    expect(berth.state.compass).toEqual(compass);
    const lease = startOf('4.3');
    const fc = lease.state.resources.FC;
    play(lease, 'power-sadrah-port', [/and the port/i, /thirty years, the eastern terminal/i]);
    expect(flagsOf(lease).zharan_port).toBe('lease');
    expect(lease.state.resources.FC).toBeCloseTo(fc + 25, 5);
    expect(lease.state.compass.IDEN).toBe(compass.IDEN - 1);
    expect(lease.state.compass.ECON).toBe(compass.ECON - 1);
    const refused = startOf('4.3');
    play(refused, 'power-sadrah-port', [/and the port/i, /not for lease/i]);
    expect(flagsOf(refused).zharan_port).toBe('refused');
    expect(refused.state.compass.IDEN).toBe(compass.IDEN + 1);
  });

  it('Zharan leans on Tarev; the stance belongs to whoever was asked first', () => {
    const game = startOf('4.3');
    Object.assign(flagsOf(game), { tarev_stance: undefined, 'security_coop.federation': undefined });
    const capacity = game.state.actors.cartels!.base.capacity;
    play(game, 'power-sadrah-port', [/the river first/i, /ask chairman morav/i]);
    expect(flagsOf(game)['security_coop.zharan']).toBe('full');
    expect(flagsOf(game).tarev_stance).toBe('zharan');
    expect(game.state.actors.cartels!.base.capacity).toBeCloseTo(capacity - 3, 5);
    const second = startOf('4.3');
    Object.assign(flagsOf(second), { tarev_stance: 'federation', 'security_coop.federation': 'full' });
    play(second, 'power-sadrah-port', [/the river first/i, /ask chairman morav/i]);
    expect(flagsOf(second).tarev_stance).toBe('federation');
  });

  it('"limited with both" lives here, after the Federation was taken and with the shielding programme funded', () => {
    const none = startOf('4.3');
    Object.assign(flagsOf(none), { 'security_coop.federation': undefined, 'initiative.foreign_shielding': true });
    expect(play(none, 'power-sadrah-port', [/the river first/i]).offered.join(' | ')).not.toMatch(/limited terms, with you and with the federation/i);
    const both = startOf('4.3');
    Object.assign(flagsOf(both), { 'security_coop.federation': 'full', 'initiative.foreign_shielding': true });
    play(both, 'power-sadrah-port', [/the river first/i, /limited terms, with you and with the federation/i]);
    expect(flagsOf(both)['security_coop.zharan']).toBe('limited');
    expect(flagsOf(both)['security_coop.federation']).toBe('limited');
  });

  it('the technology is offered once in the term: not after the Federation\'s package or the Academy', () => {
    const taken = startOf('4.3');
    Object.assign(flagsOf(taken), { tech_partner: 'federation' });
    expect(play(taken, 'power-sadrah-port').offered.join(' | ')).not.toMatch(/the technology/i);
    const game = startOf('4.3');
    Object.assign(flagsOf(game), { tech_partner: undefined, 'initiative.higher_ed': false, strawberry_research: false });
    const fc = game.state.resources.FC;
    play(game, 'power-sadrah-port', [/the technology/i, /take the package, and the depot/i]);
    expect(flagsOf(game).tech_partner).toBe('zharan');
    expect(game.state.resources.FC).toBeCloseTo(fc - 6, 5);
  });

  it('unplayed, it is a refusal he was never given the chance to hear', () => {
    const game = startOf('5.1', { skip: ['power-sadrah-port'] });
    expect(flagsOf(game).zharan_port).toBe('refused');
    expect(flagsOf(game).zharan_port_unanswered).toBe(true);
    const played = startOf('5.1', { picks: { 'power-sadrah-port': [/and the port/i, /thirty years/i] } });
    expect(flagsOf(played).zharan_port).toBe('lease');
    expect(flagsOf(played).zharan_port_unanswered).toBeUndefined();
  });
});

describe('4.3 After the reform', () => {
  const reform = (direction: RegExp, extra: Route = {}) => startOf('4.3', { ...extra, deals: { tax_reform: { opp: 'small', pm: 'favours' }, ...extra.deals }, picks: { 'p3-tax-reform': [/here's what we'll propose/i, direction], ...extra.picks } });

  it('after higher taxes Lucia Brandt brings the order book', () => {
    const game = reform(/higher taxes on high incomes/i);
    expect(flagsOf(game).tax_reformed).toBe(1);
    const econ = game.state.compass.ECON, business = game.state.actors.business!.loyalty;
    const r = play(game, 'institution-tax-notice', [/district offices/i, /five-year rule/i]);
    expect(r.heard).toMatch(/Lucia Brandt: Madam President\. This is my members' order book/);
    expect(r.heard).not.toMatch(/procurement and payroll/i);
    expect(flagsOf(game).business_pact).toBe(true);
    expect(game.state.compass.ECON).toBe(econ - 1);
    expect(game.state.actors.business!.loyalty).toBeGreaterThan(business);
  });

  it('the state bank can lend where they will not, unless it was sold', () => {
    const game = reform(/higher taxes on high incomes/i);
    const fc = game.state.resources.FC, econ = game.state.compass.ECON;
    play(game, 'institution-tax-notice', [/district offices/i, /development bank will lend/i]);
    expect(flagsOf(game).public_credit).toBe(true);
    expect(game.state.resources.FC).toBeCloseTo(fc - 15, 5);
    expect(game.state.compass.ECON).toBe(econ + 1);
    const sold = reform(/higher taxes on high incomes/i);
    flagsOf(sold).bank_sold = true;
    expect(play(sold, 'institution-tax-notice').offered.join(' | ')).not.toMatch(/development bank will lend/i);
    expect(flagsOf(sold).confidence_ignored).toBe(true);
  });

  it('after lower taxes it is the gap, and the order book stays shut', () => {
    const game = reform(/lower and simpler/i);
    expect(flagsOf(game).tax_reformed).toBe(2);
    const r = play(game, 'institution-tax-notice', [/district offices/i, /leave the state as it is/i, /sell nothing/i]);
    expect(r.heard).toMatch(/procurement and payroll/i);
    expect(r.heard).not.toMatch(/order book/);
  });

  it('with no reform the scene opens only when business has turned against the government', () => {
    const game = reform(/no reform this year/i);
    game.state.actors.business!.loyalty = -1;
    expect(available(game, 'institution-tax-notice')).toBe(false);
    game.state.actors.business!.loyalty = -4;
    expect(available(game, 'institution-tax-notice')).toBe(true);
    const r = play(game, 'institution-tax-notice');
    expect(r.heard).toMatch(/Nothing has changed on the forms this year/);
    expect(r.heard).toMatch(/order book/);
    expect(flagsOf(game).confidence_ignored).toBe(true);
    expect(flagsOf(game).tax_notice_action).toBeUndefined();
  });
});

describe('The bench after Avros', () => {
  const afterCase = (outcome: number, extra: Record<string, unknown> = {}) => {
    const game = startOf('4.1');
    Object.assign(flagsOf(game), { crisis_avros: true, avros_outcome: outcome, ...extra });
    return game;
  };

  it('floats: it is required the turn after the case broke, from 4.1 to 7.1', () => {
    const game = startOf('4.1');
    expect(available(game, 'term-bench-after-avros')).toBe(false);
    // the crisis scene is played this turn: the bench asks next turn
    Object.assign(flagsOf(game), { crisis_avros: true });
    play(game, 'p3-crisis-avros', [/here is the government's position/i, /takes no position/i]);
    expect(flagsOf(game).avros_aftermath_due).toBe(game.state.turnIndex + 1);
    expect(available(game, 'term-bench-after-avros')).toBe(false);
    game.state.turnIndex += 1;
    expect(available(game, 'term-bench-after-avros')).toBe(true);
    expect(game.isRequired(game.scene('term-bench-after-avros')!)).toBe(true);
    game.state.chapter = 7; game.state.turn = 2;
    expect(available(game, 'term-bench-after-avros')).toBe(false);
  });

  it('immunity lifted: the bench chooses, or she backs the reformer, at a price with her own party', () => {
    const statist = afterCase(1, { avros_charged: true });
    const s = play(statist, 'term-bench-after-avros');
    expect(s.heard).toMatch(/Pelan's chair is empty/);
    expect(flagsOf(statist).bench_leader).toBe('statist');
    const reformer = afterCase(1, { avros_charged: true });
    const pm = reformer.state.actors.pm!.loyalty;
    play(reformer, 'term-bench-after-avros', [/senator from ibira to have the chair/i]);
    expect(flagsOf(reformer).bench_leader).toBe('reformer');
    expect(reformer.state.actors.pm!.loyalty).toBe(pm - 2);
  });

  it('no position: Avros asks for his cousin\'s contract, and granting it is a rule bent', () => {
    const refused = afterCase(2);
    const r = play(refused, 'term-bench-after-avros');
    expect(r.heard).toMatch(/My cousin's firm has the paving contract/);
    expect(flagsOf(refused).bench_leader).toBe('avros');
    expect(flagsOf(refused).shielded_avros).toBeUndefined();
    const granted = afterCase(2);
    const corruption = Number(flagsOf(granted).corruption ?? 0);
    play(granted, 'term-bench-after-avros', [/review has other priorities/i]);
    expect(flagsOf(granted).shielded_avros).toBe(true);
    expect(Number(flagsOf(granted).corruption)).toBe(corruption + 1);
  });

  it('Kesht\'s file disciplines the bench only if she took it at 4.1', () => {
    const without = afterCase(2);
    expect(play(without, 'term-bench-after-avros').offered.join(' | ')).not.toMatch(/kesht has a file/i);
    const withFile = afterCase(2, { kesht_avros_file: true });
    const struct = withFile.state.compass.STRUCT;
    play(withFile, 'term-bench-after-avros', [/kesht has a file/i]);
    expect(flagsOf(withFile).bench_disciplined).toBe(true);
    expect(withFile.state.compass.STRUCT).toBe(struct + 1);
  });

  it('a quiet resignation: the heir is confirmed, or the bench votes', () => {
    const confirmed = afterCase(3, { salgado_resigned: true });
    const c = play(confirmed, 'term-bench-after-avros');
    expect(c.heard).toMatch(/Renata's office has an acting minister/);
    expect(flagsOf(confirmed).bench_leader).toBe('statist');
    const voted = afterCase(3, { salgado_resigned: true });
    const struct = voted.state.compass.STRUCT;
    play(voted, 'term-bench-after-avros', [/the bench should vote on its leader/i]);
    expect(flagsOf(voted).bench_leader).toBe('reformer');
    expect(voted.state.compass.STRUCT).toBe(struct - 1);
  });
});

describe('4.3 The Tabernacle and the trial plot', () => {
  it('the visit plays at 4.3 for a president who promised it, and the second Sunday at 5.1 is the last', () => {
    const promise = { picks: { 'p3-celia-ill': [/make time for me to go/i, /how are you feeling/i, /what will she need/i, /leave the arrangements with you/i, /spend a little longer/i, /i'll come\. put me at the back/i] } };
    expect(available(startOf('4.2', promise), 'party-tabernacle-visit')).toBe(false);
    const game = startOf('4.3', promise);
    expect(flagsOf(game).promised_tabernacle_visit).toBe(true);
    expect(available(game, 'party-tabernacle-visit')).toBe(true);
    const relig = game.state.compass.RELIG;
    play(game, 'party-tabernacle-visit', [/i'll stay for the service/i, /say a few words from the front/i]);
    expect(flagsOf(game).tabernacle_visit_status).toBe(2);
    expect(flagsOf(game).tabernacle_spoke).toBe(true);
    expect(game.state.compass.RELIG).toBe(relig + 1);
    const later = runRoute({ ...promise, until: 5.1, picks: { ...promise.picks, 'party-tabernacle-visit': [/another sunday/i], 'party-tabernacle-rescheduled': [/another sunday/i] } });
    expect(playedAt(later, 'party-tabernacle-visit')).toBe('4.3');
    expect(playedAt(later, 'party-tabernacle-rescheduled')).toBe('5.1');
    expect(flagsOf(later.game).tabernacle_visit_status).toBe(3);
    expect(flagsOf(later.game).promised_tabernacle_visit).toBe(false);
  });

  it('an invitation never taken up closes by itself', () => {
    const state = startOf('5.1');
    Object.assign(flagsOf(state), { promised_tabernacle_visit: true, tabernacle_visit_status: undefined });
    chapterFourSkips(state.state);
    expect(flagsOf(state).tabernacle_visit_status).toBeUndefined();
    state.state.turn = 2;
    chapterFourSkips(state.state);
    expect(flagsOf(state).tabernacle_visit_status).toBe(3);
  });

  it('the trial plot is offered at 4.3 where the knowledge came from somewhere, and says where', () => {
    const none = startOf('4.3');
    Object.assign(flagsOf(none), { 'initiative.higher_ed': false, strawberry_research: false, planting_order: false, tech_partner: undefined, veldmoor_exchange: 'declined' });
    expect(available(none, 'region-tapira-trial')).toBe(false);
    flagsOf(none).tech_partner = 'federation';
    expect(available(none, 'region-tapira-trial')).toBe(true);
    expect(play(none, 'region-tapira-trial', [/keep the proposal at the cooperative/i]).heard).toMatch(/The lab that licensed us the seed gets a copy of our readings/);
    expect(flagsOf(none).tapira_trial_held).toBe(true);
    const veldmoor = startOf('4.3');
    Object.assign(flagsOf(veldmoor), { veldmoor_exchange: 'accepted', tech_partner: undefined });
    expect(play(veldmoor, 'region-tapira-trial').heard).toMatch(/researchers who went to Veldmoor wrote this protocol/);
    expect(flagsOf(veldmoor)['vote.tapira_trial_plot']).toBeDefined();
  });
});

describe('Chapter 4 marks the compass on every axis it was asked to', () => {
  it('each of FORCE, RELIG, IDEN and STRUCT has choices in both directions in the chapter\'s scenes', () => {
    const ids = new Set(Object.values(SKELETONS).flat());
    const marks: Record<string, Set<string>> = {};
    for (const scene of content.scenes.filter(s => ids.has(s.id))) {
      for (const beat of scene.beats) for (const step of beat.steps) {
        if (step.type !== 'choices') continue;
        for (const choice of step.choices) for (const { effect } of choice.effects) {
          if (effect.type === 'compass' && effect.delta !== 0) (marks[effect.axis] ??= new Set()).add(effect.delta > 0 ? '+' : '-');
        }
      }
    }
    for (const axis of ['FORCE', 'RELIG', 'IDEN', 'STRUCT', 'ECON', 'WELF']) expect([...(marks[axis] ?? [])].sort().join(''), axis).toBe('+-');
  });
});

describe('The legal and political limits of a strike settlement', () => {
  it('reads the enacted emergency power before offering a temporary order', () => {
    for (const rule of ['restricted', 'review']) {
      const game = startOf('4.2');
      flagsOf(game)['constitution.emergency'] = rule;
      game.state.resources.FC = 100;
      const scene = play(game, 'p3-crisis-strikes', [/can we meet their demands/i, /here is what/i, /decree what/i]);
      expect(scene.offered.some(label => /decree what/i.test(label))).toBe(rule === 'review');
      expect(scene.heard).toContain(rule === 'review' ? 'Senate for review' : 'through the Senate');
    }
  });

  it('remembers the lost wage supplement at the port bargaining table', () => {
    const game = startOf('4.2');
    Object.assign(flagsOf(game), { crisis_strikes: true, strike_outcome: 1, 'vote.strike_package': 'watered' });
    const meeting = play(game, 'region-ibicui-port-gate');
    expect(meeting.heard).toContain('Senate took the supplement out');
    expect(meeting.heard).not.toContain("package is on the pay slips");
  });
});

describe('Early advice at the constitutional sitting', () => {
  it('keeps the lead private and the same authority choices open with or without it', () => {
    const g = startOf('4.1');
    const prefs = [/keep the current distribution/i, /take up local powers/i, /keep the current rule/i, /file this draft/i];
    const plain = play(g, 'term-pec-draft', prefs);
    const warned = startOf('4.1');
    warned.state.flags['intel.lead.impasse'] = 8;
    const lead = play(warned, 'term-pec-draft', prefs);
    expect(plain.heard).not.toMatch(/ask about the page/i);
    expect(lead.heard).toMatch(/ask about the page/i);
    expect(lead.heard).toMatch(/comes home a seat short/i);
    expect(lead.offered).toEqual(plain.offered);
  }, 30000);

  it('brings the next tax vote into the room before the player spends political capital', () => {
    const g = startOf('4.1');
    Object.assign(g.state.flags, { 'coalition.watch.term_pec.reach': 'fail', 'coalition.watch.tax_reform': 'edge' });
    expect(play(g, 'term-pec-vote', [/call the vote/i]).heard).toMatch(/spend every favour today/i);
    const tax = startOf('4.2');
    tax.state.flags['coalition.watch.tax_reform.d1'] = 'short';
    expect(play(tax, 'p3-tax-reform').heard).toMatch(/coalition office rang the benches/i);
  }, 30000);
});

describe('A different brief in chapter four', () => {
  it.each([
    [1, /while the mine is being built/i, 'first sale'],
    [4, /credit for freight/i, 'Thirty kilometres'],
    [0, /better water supply/i, 'water bill'],
  ] as const)('can question Lessa on project %i and return to the benches', (project, option, answer) => {
    const game = startOf('4.1');
    Object.assign(flagsOf(game), {project1_awarded:project, taua_award_scope:'yard', 'initiative.municipal_works':true});
    const r = play(game,'p2-reform-push',[option,/let's talk about what/i,/takes no position/i]);
    expect(r.heard).toContain(answer);
    expect(r.offered.filter(label => option.test(label))).toHaveLength(1);
  });
  it('requires both departments to have staff for a joint check', () => {
    const game=startOf('4.1');
    Object.assign(flagsOf(game),{anticorruption_formed:true,'initiative.domestic_monitoring':true,informants:2});
    game.state.resources.FC=12;
    play(game,'institution-kesht-referral',[/second an accountant/i]);
    expect(flagsOf(game).paired_register).toBe(true);
    expect(game.state.resources.FC).toBe(9);
  });
  it.each([
    ['transfers','household',/send seed alone/i,'seed',4],
    ['municipal_works','infrastructure',/collect the seed on Thursday/i,'food_and_seed',8],
  ] as const)('offers the %s route only after local conditions improve', (policy,index,option,result,cost) => {
    const game=startOf('4.3');
    const s=game.state;
    s.flags['initiative.'+policy]=true;
    s.resources.FC=15;
    const initial = Number(s.flags['baseline.'+index+'.mognagna']);
    s.regions.mognagna![index]=initial;
    const flat = Game.fromState(content, structuredClone(s));
    expect(play(flat,'fiscal-relief-order').offered.some(label=>option.test(label))).toBe(false);
    s.regions.mognagna![index]=initial+1;
    play(game,'fiscal-relief-order',[option]);
    expect(s.flags.fiscal_relief_order).toBe(result);
    expect(s.resources.FC).toBe(15-cost);
  });
});
