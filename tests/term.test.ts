import { describe, expect, it } from 'vitest';
import { loadContent } from '../src/content/loader';
import { validateContent } from '../src/content/validate';
import { Game } from '../src/game/game';
import { applyDebtPolicy } from '../src/game/debt';
import { resolveVote } from '../src/game/politics';
import { activateMandates, advanceTermRecords, budgetSettlement, commitMinistryTotals, inheritedBudget, resolveElection, resolveRunoff } from '../src/game/term';

const content = loadContent();

function scene(game: Game, id: string, prefer: RegExp) {
  const runner = game.startScene(id);
  for (let step = 0; step < 5_000; step++) {
    const item = runner.next();
    if (item.type === 'end') {
      expect(runner.warnings, id).toEqual([]);
      game.completeScene(id, item.nextScene);
      return;
    }
    if (item.type === 'choices') {
      const choices = item.options.filter(option => option.affordable && !option.locked);
      const chosen = choices.find(option => prefer.test(option.choice.label))
        ?? choices.find(option => /finish|enough|leave|return|continue|keep|ready|file this/i.test(option.choice.label))
        ?? choices[0];
      expect(chosen, id + ':' + runner.currentBeat).toBeDefined();
      runner.choose(chosen!.index);
    }
    if (item.type === 'ui') {
      if (item.action === 'vote') {
        const bill = content.bills.find(candidate => candidate.id === item.arg);
        expect(bill).toBeDefined();
        resolveVote(game.state, bill!, {});
      } else if (item.arg === 'debt') {
        applyDebtPolicy(game.state, 3, 0);
      } else if (item.arg === 'budget-sign' || item.arg === 'budget-final') {
        const choices = inheritedBudget(content);
        if (item.arg === 'budget-sign' && game.state.flags.budget_outcome === 'reduced') choices.planning = { tier: 'cut' };
        expect(commitMinistryTotals(game.state, content, choices, item.arg === 'budget-final')).toBe(true);
      } else {
        expect(['budget-draft', 'election-result']).toContain(item.arg);
      }
    }
  }
  throw new Error(`Scene ${id} did not finish (at ${runner.currentBeat})`);
}

describe('first term', () => {
  it('loads every scheduled encounter across 24 turns', () => {
    expect(content.chapters).toHaveLength(8);
    expect(content.chapters.flatMap(ch => ch.turns)).toHaveLength(24);
    expect(content.warnings).toEqual([]);
    expect(validateContent(content, Game.newGame(content).state)).toEqual([]);
    const ids = new Set(content.scenes.map(scene => scene.id));
    for (const turn of content.chapters.flatMap(ch => ch.turns)) {
      for (const id of turn.scenes) expect(ids.has(id), id).toBe(true);
    }
  });

  it.each([
    ['retirement', /finish the term without standing|reserve the capital|leave the capital uncommitted/i],
    ['candidate', /seek the popular movement nomination|finish the housing|sign the work order/i],
  ])('plays from inauguration to the epilogue on the %s route', (route, prefer) => {
    const game = Game.newGame(content);
    for (let step = 0; step < 24 && !game.state.ended; step++) {
      for (let i = 0; i < 60 && !game.state.ended; i++) {
        const available = game.availableScenes().filter(scene => !game.isLocked(scene));
        const next = game.forcedScene() ?? available.find(scene => game.isRequired(scene))
          ?? available.find(scene => ['term-port', 'term-award-1-6', 'p2-site-tamarin', 'term-final-address'].includes(scene.id)
            || scene.id.startsWith('term-campaign-'));
        if (!next) break;
        scene(game, next.id, prefer);
      }
      if (game.state.ended) break;
      expect(game.pendingRequired().map(scene => scene.id)).toEqual([]);
      game.endTurn();
    }
    expect(game.state.completedScenes).toContain('term-epilogue');
    expect(game.state.ended).toBe(true);
    expect(game.state.flags.term_ending).toMatch(route === 'retirement' ? /^handover$/ : /^(reelected|defeated)$/);
    if (route === 'candidate') expect(game.state.flags.project1_operating).toBe(6);
  });

  it('distinguishes the four Senate budget outcomes', () => {
    expect([40, 44, 51, 65].map(budgetSettlement)).toEqual(['reduced', 'flat', 'growth', 'large']);
  });

  it('separates ministry totals from the later instruction', () => {
    const game = Game.newGame(content);
    const choices = inheritedBudget(content);
    expect(commitMinistryTotals(game.state, content, choices)).toBe(true);
    expect(game.state.flags['initiative.public_health']).toBeUndefined();
    game.state.flags['mandate.public_health'] = true;
    activateMandates(game.state, content);
    expect(game.state.flags['initiative.public_health']).toBe(true);
    choices.health = { tier: 'cut' };
    expect(commitMinistryTotals(game.state, content, choices, true)).toBe(false);
  });

  it('uses the enacted state-count rule and holds a runoff on a split return', () => {
    const game = Game.newGame(content);
    const { state } = game;
    state.flags.candidate = 'pm';
    state.flags.pec_due = state.turnIndex;
    state.flags.pec_electoral_proposed = true;
    advanceTermRecords(state);
    for (const region of Object.values(state.regions)) region.approval = 0;
    state.flags['campaign.ibira'] = 100;
    state.flags['campaign.mognagna'] = 100;
    resolveElection(state);
    expect(state.flags['election.total.lara']).toBe(2);
    expect(state.flags.runoff).toBe(true);
    expect(state.flags.term_ending).toBeUndefined();
    resolveRunoff(state);
    expect(state.flags.term_ending).toMatch(/^(reelected|defeated)$/);
  });
});
