import { expect, it } from 'vitest';
import { Game } from '../src/game/game';
import { loadContent } from '../src/content/loader';
import posts from '../content/social.json';

it('pairs every article with one complete, individually written social post', () => {
  const { news } = loadContent();
  expect(news.map(n => n.id).sort()).toEqual(Object.keys(posts).sort());
  expect(new Set(news.map(n => n.post)).size).toBe(news.length);
  for (const n of news) {
    expect(n.post, n.id).toMatch(/[.?!’”]$/);
    expect(n.post, n.id).not.toBe(n.headline);
    expect(n.post, n.id).not.toMatch(/…|\[flag|\bper turn\b/);
  }
});

it('displays correspondence in the sender’s own words without a redundant title', () => {
  const letters = loadContent().popups.filter(p => p.kind === 'note');
  expect(letters.length).toBeGreaterThan(0);
  for (const p of letters) {
    expect(p.from, p.id).toBeTruthy();
    expect(p.text, p.id).not.toMatch(/handwritten, on|it is signed|his card reached|we will say why/i);
    expect(p.title, p.id).toBeUndefined();
  }
});

it('waits for the speech and repairs premature reactions in opening saves', () => {
  const c = loadContent();
  const initial = Game.newGame(c);
  expect(initial.activePopups().some(p => p.id.startsWith('r1-'))).toBe(false);
  initial.state.activePopups.push('r1-katanai-cheers');
  initial.state.shownPopups.push('r1-katanai-cheers');
  const game = Game.fromState(c, structuredClone(initial.state));
  expect(game.state.activePopups).not.toContain('r1-katanai-cheers');
  game.state.flags.address_skipped_welf = true;
  game.state.flags.address_econ = 2;
  game.completeScene('p1-inauguration');
  expect(game.state.activePopups).toContain('r1-katanai-muted');
  expect(game.state.activePopups).toContain('r1-stveldra-pleased');
  expect(game.state.activePopups).not.toContain('r1-katanai-cheers');
  game.readPopup('r1-katanai-muted');
  const restored = Game.fromState(c, structuredClone(game.state));
  expect(restored.isRead('r1-katanai-muted')).toBe(true);
  expect(restored.state.activePopups).toEqual(game.state.activePopups);
  const other = Game.newGame(c);
  other.state.flags.address_skipped_welf = false;
  other.state.flags.address_econ = 1;
  other.completeScene('p1-inauguration');
  expect(other.state.activePopups).toContain('r1-katanai-cheers');
  expect(other.state.activePopups).toContain('r1-stveldra-worried');
  expect(other.state.activePopups).not.toContain('r1-katanai-muted');
});
