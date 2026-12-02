// Fixtures for tests that play one scene from a chosen point of the term (the same two helpers as
// tests/routes/nominees.test.ts, kept in a module with no tests of its own so that importing them runs nothing else).
import { expect } from 'vitest';
import { content } from './harness';
import { Game } from '../../src/game/game';
import { resolveVote } from '../../src/game/politics';
import { countElection } from '../../src/game/term';

export type Flags = Record<string, string | number | boolean>;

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
