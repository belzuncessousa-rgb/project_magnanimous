// Review round 2 (docs/story/arcs/_REVIEW-ROUND-2.md), package 11 and the education and technology items: one short
// test per fix, each playing the one scene (or the one engine rule) the fix touched against chosen flags.
import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { Game } from '../../src/game/game';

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
    const played = play(game, 'region-mognagna-land-register', [/leave his estate out of the docket/i]);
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
      expect(said(played, /welcome to the ten minutes/i), JSON.stringify(flags)).toBe(true);
      expect(said(played, /now's your chance/i), JSON.stringify(flags)).toBe(false);
    }
  });

  it('B49: the crews of the drought come back at 7.2 and at the Tapira stop', () => {
    const paid = gameAt(7, 2, { planting_report: 'followup', tapira_bailout: 'crews_first' });
    expect(said(play(paid, 'region-tapira-planting-estimate'), /crews were paid on the Friday/i)).toBe(true);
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
    expect(said(n, /prints no name this year/i)).toBe(true);
    expect(said(n, /posters carry the Movement's candidate/i)).toBe(false);
    const movement = gameAt(8, 2, { campaign_active: true, candidate: 'pm' });
    expect(play(movement, 'term-campaign-ibicui').speakers).not.toContain('Dorival Sena');
  });

  it('M6: Sena warns at 4.1 that the lever of 3.1 runs out, a turn before the port table', () => {
    const note = content.popups.find(p => p.id === 'm41-port-lever')!;
    expect(note).toBeTruthy();
    expect(note.chapter).toBe(4);
    expect(note.turn).toBe(1);
    expect(String(note.when)).toMatch(/strike_palliatives/);
    expect(String(note.when)).toMatch(/wage_floor/);
  });
});
