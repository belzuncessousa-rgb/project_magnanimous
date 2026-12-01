// A seeded random walk through the calendar: every available scene is opened, every choice is taken at random, the
// screens are answered the way the harness answers them. Used by the chapter tests to show that every branch of every
// scene reaches an exit. `untilChapter` is the last chapter played (8 plays to the end of the term).
import { expect } from 'vitest';
import { content, cutToCeiling } from './harness';
import { Game } from '../../src/game/game';
import { applyDebtPolicy } from '../../src/game/debt';
import { resolveVote } from '../../src/game/politics';
import { commitMinistryTotals, countElection, inheritedBudget } from '../../src/game/term';

export interface Walk { played: Set<string>; trail: Set<string>; warnings: string[]; game: Game }

/** The fourth argument is either a game already advanced by another driver (a route played to the turn before the
 *  chapters under test; the walk continues from there and `setup` is not applied) or the old `{ mix }` option, kept
 *  for callers: the generator always draws from its high bits now. */
export function randomWalk(seed: number, untilChapter: number, setup?: (game: Game) => void, startOrOptions?: Game | { mix?: boolean }): Walk {
  const start = startOrOptions instanceof Game ? startOrOptions : undefined;
  const game = start ?? Game.newGame(content);
  if (!start) setup?.(game);
  let k = seed * 7919 + 13;
  // the high bits of the generator: its low bits repeat with a short period and would never draw some options
  const pick = (n: number) => Math.floor(((k = (k * 1103515245 + 12345) % 2147483648) / 2147483648) * n);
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
          } else if (item.action === 'open' && item.arg === 'election-count') {
            countElection(state);
          } else if (item.arg === 'budget-sign') {
            const choices = inheritedBudget(content);
            if (state.flags.budget_outcome === 'reduced') cutToCeiling(state, choices);
            commitMinistryTotals(state, content, choices, false);
          } else if (item.arg === 'budget-final') {
            // sign what is already in force
            const choices = inheritedBudget(content);
            for (const m of content.ministries) { const t = state.flags['budget.' + m.id]; if (typeof t === 'string') choices[m.id] = { tier: t as 'low' }; }
            commitMinistryTotals(state, content, choices, true);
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

