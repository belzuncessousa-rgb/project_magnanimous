// Review round 2 (docs/story/arcs/_REVIEW-ROUND-2.md), package 11 and the education and technology items: one short
// test per fix, each playing the one scene (or the one engine rule) the fix touched against chosen flags.
import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { Game } from '../../src/game/game';
import { privateShare, projectForm, projectIncome, projectIncomePerTurn, extraOrderPrice, projectPrice, slotRound } from '../../src/core/control';
import { syncProjectStates } from '../../src/game/course';
import { EXPORT_TUNING, exportProducers, exportTurn, oreTravelsByRail } from '../../src/game/exports';
import { advanceTermRecords } from '../../src/game/term';

type Flags = Record<string, string | number | boolean>;

/** A game standing at the start of a given turn, with no scene played. */
export function gameAt(chapter: number, turn: number, flags: Flags = {}): Game {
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

export interface Played { choices: string[]; speakers: string[]; lines: string[]; beats: string[]; offered: string[] }

/** Plays one scene: the first offered option matching a pick is taken (picks are used in order), else the first option. */
export function play(game: Game, id: string, picks: RegExp[] = []): Played {
  const runner = game.startScene(id);
  const left = [...picks];
  const out: Played = { choices: [], speakers: [], lines: [], beats: [], offered: [] };
  for (let step = 0; step < 2000; step++) {
    const item = runner.next();
    if (item.type === 'prose') {
      if (item.prose.speaker) out.speakers.push(item.prose.speaker);
      out.lines.push(`${item.prose.speaker ?? ''}: ${item.prose.text}`);
    } else if (item.type === 'choices') {
      const options = item.options.filter(o => o.affordable && !o.locked);
      expect(options.length, `${id}: an option can be taken at ${runner.currentBeat}`).toBeGreaterThan(0);
      out.offered.push(...options.map(o => o.choice.label));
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

const said = (played: Played, pattern: RegExp) => played.lines.some(line => pattern.test(line));

describe('Labour (review round 2: B47, B48, B49, T17, T25, M6)', () => {
  it('B47: siding with the Coronéis is an option of the land register, with Porper in the room', () => {
    const game = gameAt(6, 3, { 'initiative.judicial': true });
    game.state.completedScenes.push('p2-dry-season');
    const welf = game.state.compass.WELF;
    const played = play(game, 'region-mognagna-land-register', [/his estate stays off the first docket/i]);
    expect(played.speakers).toContain('Julio Porper');
    expect(game.state.flags.coronel_pact).toBe(true);
    expect(game.state.flags.mognagna_title).toBe('held');
    expect(game.state.compass.WELF).toBeLessThan(welf);
    // Arruda answers for it at the title report
    const report = gameAt(7, 3, { coronel_pact: true, mognagna_title: 'held' });
    expect(said(play(report, 'region-mognagna-title-report'), /left his estate out of the docket/i)).toBe(true);
  });

  it('B48: releasing the forty-one is the amnesty; the port table and the kitchen do not ask again', () => {
    const strikes = content.scenes.find(s => s.id === 'p3-crisis-strikes')!;
    const release = strikes.beats.find(b => b.id === 'force')!.steps.flatMap(s => s.type === 'choices' ? s.choices : []).find(c => /release him today/i.test(c.label))!;
    expect(JSON.stringify(release.effects)).toMatch(/strike_amnesty/);
    const released: Flags = { crisis_strikes: true, strike_outcome: 3, marco_arrested: true, marco_released: true, strike_amnesty: true };
    const table = gameAt(4, 2, { ...released, strike_followup_due: 0 });
    const port = play(table, 'region-ibicui-port-gate');
    expect(port.beats).not.toContain('charges');
    expect(port.speakers).toContain('Marco Prestes');
    const kitchen = gameAt(6, 3, released);
    kitchen.state.completedScenes.push('p3-marco');
    expect(play(kitchen, 'personal-marco-kitchen').beats).not.toContain('arrested');
    // kept in the cells, the question is still asked
    const kept = gameAt(4, 2, { crisis_strikes: true, strike_outcome: 3, marco_arrested: true, strike_followup_due: 0 });
    expect(play(kept, 'region-ibicui-port-gate').beats).toContain('charges');
  });

  it('T17: a president who left the port to its operators gets the ten minutes', () => {
    for (const flags of [{ port_settlement: 'wage_floor' }, { 'control.port_authority': 'private' }] as Flags[]) {
      const game = gameAt(6, 3, flags);
      game.state.completedScenes.push('p3-marco');
      const played = play(game, 'personal-marco-kitchen');
      expect(said(played, /closing in ten minutes.*while I finish up/i), JSON.stringify(flags)).toBe(true);
      expect(said(played, /now's your chance/i), JSON.stringify(flags)).toBe(false);
    }
  });

  it('a strike in the same turn as the kitchen: Marco is at the gate until she has met it, and the lock-up is this week\'s', () => {
    // the state line that skips the port table strikes at the end of 6.2; the crisis scene and the kitchen share 6.3
    const under = gameAt(6, 3, { crisis_strikes: true });
    under.state.completedScenes.push('p3-marco');
    const kitchenScene = under.scene('personal-marco-kitchen')!;
    expect(under.isAvailable(kitchenScene)).toBe(false);
    // once the strike scene has been played in that turn, the kitchen opens and he says where he has been
    const met = gameAt(6, 3, { crisis_strikes: true, seen_crisis_strikes: true, strike_outcome: 1 });
    met.state.completedScenes.push('p3-marco');
    met.state.flags.strike_followup_due = met.state.turnIndex + 1;
    expect(met.isAvailable(kitchenScene)).toBe(true);
    expect(said(play(met, 'personal-marco-kitchen'), /at gate four until this week/i)).toBe(true);
    // arrested in the same turn: not "nine days" remembered, and the question is still asked
    const arrested = gameAt(6, 3, { crisis_strikes: true, seen_crisis_strikes: true, strike_outcome: 3, marco_arrested: true, marco_charged: true });
    arrested.state.completedScenes.push('p3-marco');
    arrested.state.flags.strike_followup_due = arrested.state.turnIndex + 1;
    const same = play(arrested, 'personal-marco-kitchen', [/i was wrong about the charge/i]);
    expect(same.beats).toContain('arrested');
    expect(said(same, /nine days/i)).toBe(false);
    expect(said(same, /came out of the Katanaí lock-up this week/i)).toBe(true);
    // a strike of an earlier year is told as before
    const old = gameAt(6, 3, { crisis_strikes: true, seen_crisis_strikes: true, strike_outcome: 3, marco_arrested: true, marco_charged: true, strike_followup_due: 8 });
    old.state.completedScenes.push('p3-marco');
    const later = play(old, 'personal-marco-kitchen');
    expect(said(later, /I spent nine days in the Katanaí lock-up/i)).toBe(true);
    expect(said(later, /at gate four until this week|this week, on bail/i)).toBe(false);
  });

  it('lets Lara help at closing after the arrest without assuming Marco has forgiven her', () => {
    for (const [answer, close] of [[/wrong about the charge/i, true], [/sign it again/i, false]] as const) {
      const game = gameAt(6, 3, { marco_arrested: true });
      const visit = play(game, 'personal-marco-kitchen', [answer, /anything I can do before you close/i]);
      expect(game.state.flags.marco_kitchen_help).toBe(true);
      expect(said(visit, /he washes and you dry/i)).toBe(close);
      expect(said(visit, /other end of the kitchen/i)).toBe(!close);
    }
  });

  it('B49: the crews of the drought come back at the chairs (Vando) and at the Tapira stop', () => {
    const paid = gameAt(8, 2, { campaign_active: true, tapira_bailout: 'crews_first' });
    expect(said(play(paid, 'term-campaign-tapira'), /paid the crews before the growers/i)).toBe(true);
    const stop = gameAt(8, 2, { campaign_active: true, tapira_bailout: 'plain' });
    expect(said(play(stop, 'term-campaign-tapira'), /back pay was not in it/i)).toBe(true);
    const silent = gameAt(8, 2, { campaign_active: true });
    expect(play(silent, 'term-campaign-tapira').speakers).not.toContain('Cane cutter');
  });

  it('T25: on a Capital Party run Sena says whom the Confederation backs', () => {
    const against = gameAt(8, 2, { campaign_active: true, candidate: 'cp' });
    const a = play(against, 'term-campaign-ibicui');
    expect(said(a, /posters carry the Movement's candidate/i)).toBe(true);
    expect(a.speakers).toContain('Marco Prestes');
    const neutral = gameAt(8, 2, { campaign_active: true, candidate: 'cp', port_settlement: 'indexed', marco_bond: 'held' });
    const n = play(neutral, 'term-campaign-ibicui');
    expect(said(n, /leaving the name off the Confederation's posters this year/i)).toBe(true);
    expect(said(n, /posters carry the Movement's candidate|Confederation is with the Movement/i)).toBe(false);
    const movement = gameAt(8, 2, { campaign_active: true, candidate: 'pm' });
    expect(play(movement, 'term-campaign-ibicui').speakers).not.toContain('Dorival Sena');
  });

  it('M6: Sena warns at 4.1 that the lever of 3.1 runs out, a turn before the port table', () => {
    const note = content.popups.find(p => p.id === 'm41-port-season')!;
    expect(note).toBeTruthy();
    expect(note.chapter).toBe(4);
    expect(note.turn).toBe(1);
    expect(String(note.when)).toMatch(/strike_palliatives/);
    expect(String(note.when)).toMatch(/wage_floor/);
  });
});

describe('Great Projects (review round 2: B41, B25, B38, and the extra order of each round)', () => {
  const choicesOf = (scene: string, beat: string) => content.scenes.find(s => s.id === scene)!.beats.find(b => b.id === beat)!
    .steps.flatMap(s => (s.type === 'choices' ? s.choices : []));

  it('the extra order of round one is offered at the works meeting while the cash is there, at twice the price', () => {
    const awarded: Flags = { great_project: 4, project1_awarded: 4, 'control.project1': 'private', 'project.4': 'awarded' };
    const game = gameAt(4, 1, awarded);
    const played = play(game, 'p3-project-incident', [/compensate the families/i, /order the tauá mine as well/i, /a private operator runs it/i]);
    expect(played.offered).not.toContain('"Order the railway as well."');
    expect(game.state.flags.project3_awarded).toBe(1);
    expect(game.state.flags['control.project3']).toBe('private');
    expect(game.state.resources.FC).toBe(200 - 10 - extraOrderPrice(3, 1));
    expect(game.state.flags.project3_due).toBe(game.state.turnIndex + 3);
    expect(game.state.flags['project.1']).toBe('awarded');
    // without the cash the page is never shown
    const poor = gameAt(4, 1, awarded);
    poor.state.resources.FC = 30;
    const quiet = play(poor, 'p3-project-incident', [/full investigation/i]);
    expect(quiet.beats).not.toContain('extra');
    expect(poor.state.flags.project3_awarded).toBeUndefined();
    // nor to a Treasury that has drawn new debt: the order is paid from money it did not borrow
    const indebted = gameAt(4, 1, { ...awarded, debt_borrowed: true });
    expect(play(indebted, 'p3-project-incident', [/full investigation/i]).beats).not.toContain('extra');
    // and the first answer keeps the money
    const kept = gameAt(4, 1, awarded);
    play(kept, 'p3-project-incident', [/full investigation/i]);
    expect(kept.state.flags.project3_awarded).toBeUndefined();
  });

  it('the extra orders print the prices of their round and are refused to a project already chosen', () => {
    for (const [scene, slot] of [['p3-project-incident', 3], ['term-project-works-second', 4]] as const) {
      const orders = choicesOf(scene, 'extra').filter(c => /as well/i.test(c.label));
      expect(orders.length, scene).toBe(slot === 3 ? 3 : 6);
      for (const order of orders) {
        const text = JSON.stringify(order);
        const id = Number(/project\.(\d)/.exec(text)![1]);
        expect(text, order.label).toContain(`"FC":${extraOrderPrice(slot, id)}`);
        expect(text, order.label).toContain(`project${slot}_awarded`);
      }
    }
    const second = gameAt(6, 3, { great_project2: 5, project2_awarded: 5, 'control.project2': 'private', 'project.5': 'awarded', 'project.4': 'operating', 'project.1': 'operating' });
    const played = play(second, 'term-project-works-second', [/dredge the other landings/i, /order the technology hub as well/i, /a state company runs it/i]);
    expect(played.offered.some(l => /order the railway as well/i.test(l))).toBe(false);
    expect(played.offered.some(l => /order the river network as well/i.test(l))).toBe(false);
    expect(second.state.flags.project4_awarded).toBe(2);
    expect(second.state.flags.project4_due).toBe(second.state.turnIndex + 1);
  });

  it('an extra order opens like any other and every project rule counts it', () => {
    const state = Game.newGame(content).state;
    Object.assign(state.flags, { project3_awarded: 1, 'control.project3': 'private', project3_due: state.turnIndex });
    advanceTermRecords(state);
    expect(state.flags.project3_operating).toBe(1);
    syncProjectStates(state);
    expect(state.flags['project.1']).toBe('operating');
    expect(exportProducers(state)).toEqual(['ibira']);
    expect(projectForm(state, 3)).toBe('private');
    expect(privateShare(state)).toBeGreaterThan(privateShare(Game.newGame(content).state));
    const owned = Game.newGame(content).state;
    Object.assign(owned.flags, { project4_awarded: 4, project4_operating: 4, 'control.project4': 'state' });
    expect(projectIncome(owned)).toBe(projectIncomePerTurn(4, 'state'));
  });

  it('B41: ore on the railway ships more from Ibira and is off the cartels\' river', () => {
    const run = (flags: Flags) => {
      const state = Game.newGame(content).state;
      Object.assign(state.flags, { project1_operating: 1, project2_operating: 4, project1_awarded: 1, project2_awarded: 4, 'control.project1': 'mixed', 'control.project2': 'mixed', export_agreement: 'standard', export_operating: true, cartel_toll: true, ...flags });
      const before = state.regions.ibira!.output;
      exportTurn(state);
      return state.regions.ibira!.output / before - 1;
    };
    const river = run({ ore_on_rail: 'river' }), rail = run({ ore_on_rail: 'rail' });
    expect(river).toBeCloseTo(EXPORT_TUNING.producerRate * 0.8, 6);
    expect(rail).toBeCloseTo(EXPORT_TUNING.producerRate * EXPORT_TUNING.oreOnRail, 6);
    const noLine = Game.newGame(content).state;
    Object.assign(noLine.flags, { project1_operating: 1, ore_on_rail: 'rail' });
    expect(oreTravelsByRail(noLine)).toBe(false);
  });

  it('B25, B38: Veldmoor runs the hub only after an accepted offer; both powers pay together while both relations are good', () => {
    const partner = JSON.stringify(choicesOf('term-project-second', 'hub-partner').find(c => /veldmoor/i.test(c.label)));
    expect(partner).toContain('"v":"academy"');
    expect(partner).toContain('"v":"places"');
    const both = JSON.stringify(choicesOf('term-project-second', 'finance').find(c => /both powers/i.test(c.label)));
    expect(both).not.toMatch(/pryce_bargain/);
  });
});

it('honours the Federation loan in Ibira while allowing inland works', () => {
  for (const [project, restricted] of [[/rare earths in Ibira/i, true], [/Ibira river network/i, true], [/Mognagna water system/i, false], [/national railway/i, false]] as const) {
    const game = gameAt(5, 3, { zharan_financing_closed: true });
    game.state.countries.zharan!.relation = 5;
    game.state.countries.federation!.relation = 5;
    const meeting = play(game, 'term-project-second', [project]);
    expect(meeting.choices.some(c => project.test(c))).toBe(true);
    expect(meeting.offered.some(c => /take Zharan's money/i.test(c))).toBe(!restricted);
    expect(meeting.offered.some(c => /both powers/i.test(c))).toBe(!restricted);
    expect(meeting.offered.some(c => /take the Arennian Federation's money/i.test(c))).toBe(true);
  }
});
