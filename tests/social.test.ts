import { expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { loadContent } from '../src/content/loader';
import { Game } from '../src/game/game';
import { accounts, everyday, life, photoPath, photos, reactions, socialIssues, ticketReaction, timeline } from '../src/game/social';

const content = loadContent();
it('keeps personal posts, portraits and photographs available across the newspaper calendar', () => {
  for (const c of content.chapters) for (const t of c.turns) {
    if (c.id === 8 && t.turn === 3) continue; // election and epilogue
    const residents = life[c.id + '.' + t.turn] ?? [];
    expect(residents.length).toBeGreaterThan(0);
    expect(new Set(residents.map(post => post.author)).size).toBe(residents.length);
  }
  for (const id of Object.keys({ ...reactions, ...everyday })) expect(content.news.some(n => n.id === id), id).toBe(true);
  for (const [author, [, , portrait]] of Object.entries(accounts)) {
    if (!portrait) expect(existsSync('public/tablet/social/' + author + '.webp'), author).toBe(true);
    if (portrait) expect(existsSync('public/portraits/web/' + portrait + '-standing.webp'), portrait).toBe(true);
  }
  for (const photo of Object.keys(photos) as (keyof typeof photos)[]) expect(existsSync('public/' + photoPath(photo)), photo).toBe(true);
});

it('distinguishes a running mate, a rival and a campaign hire without leaking outcomes', () => {
  const joined = timeline('8.1', ['n81-ledger-ticket-cp'], true);
  const opposed = timeline('8.1', ['n81-ledger-ticket-pm'], false);
  expect(joined.find(p => p.author === 'lucas')?.body).toContain('signature');
  expect(opposed.find(p => p.author === 'lucas')?.body).toMatch(/nomination.*forum/i);
  expect(joined[0]?.body).toContain('Communications');
  expect(opposed.find(p => p.author === 'nara')?.body).toContain('extra night');
  expect(timeline('8.2', [], true)[0]?.body).toContain('sandwich');
  expect(timeline('8.2', [], false).some(p => p.body.includes('sandwich'))).toBe(false);
  expect(timeline('opening', [], false).some(p => p.photo)).toBe(true);
});

it('keeps the same issue through a save and replaces it on the next publication', () => {
  const g = Game.newGame(content);
  const first = g.endTurn().edition;
  const loaded = Game.fromState(content, structuredClone(g.state));
  expect(loaded.state.lastIssue).toEqual(g.state.lastIssue);
  expect(loaded.state.lastIssue?.dateLabel).toBe(first.dateLabel);
  expect(loaded.state.lastIssue?.ids.sort()).toEqual(first.papers.flatMap(p => p.items.map(i => i.id)).sort());
  loaded.endTurn();
  expect(loaded.state.lastIssue?.slot).toBe('1.2');
  expect(loaded.state.lastIssue?.ids.some(id => id.startsWith('c1t1'))).toBe(false);
});

it('keeps the two paperless weeks distinct and preserves their posts after reloading', () => {
  const game = Game.newGame(content);
  for (let i = 0; i < 5; i++) game.endTurn();
  const history = socialIssues(Game.fromState(content, structuredClone(game.state)).state);
  expect(history.map(entry => entry.slot)).toEqual(['2.2', '2.1', '1.3', '1.2', '1.1', 'opening']);
  expect(history[0]?.posts.some(p => p.body.includes('back table'))).toBe(true);
  expect(history[1]?.posts.some(p => p.photo === 'nightbus')).toBe(true);
});

it('shows consequences through daily work and keeps Bia out of campaign recruitment', () => {
  const read = (id: string) => timeline('5.2', [id], false).find(p => p.author === 'davi')?.body;
  expect(read('n52-ledger-tapira-planting')).toContain('back field too');
  expect(read('n52-ledger-tapira-refused')).toContain('grazing');
  for (const slot of ['8.1', '8.2']) {
    const bia = (hired: boolean) => timeline(slot, [], hired).find(p => p.author === 'bia');
    expect(bia(true)).toEqual(bia(false));
  }
});


it('keeps the running mate’s published tone when a later private conversation changes the relationship', () => {
  const id = 'n81-ledger-ticket-cp';
  const g = Game.newGame(content);
  const flags = g.state.flags;
  flags['bond.lucas'] = 0;
  const neutral = ticketReaction([id], flags);
  flags['bond.lucas'] = 2;
  const warm = ticketReaction([id], flags);
  flags.lucas_breach = true;
  const distant = ticketReaction([id], flags);
  expect(new Set([neutral, warm, distant]).size).toBe(3);
  expect(distant).toContain('party office');
  g.state.chapter = 8;
  g.state.turn = 1;
  g.state.turnIndex = 21;
  flags.candidate = 'cp';
  g.collectEdition();
  expect(g.state.socialIssues?.at(-1)?.ids).toContain(id);
  flags.lucas_breach = false;
  const restored = Game.fromState(content, structuredClone(g.state));
  expect(socialIssues(restored.state)[0]!.posts.find(p => p.author === 'lucas')?.body).toBe(distant);
  expect(ticketReaction(['n81-ledger-ticket-pm'], flags)).toBeUndefined();
});

it('preserves live articles and resident posts through reload, closing and later choices', () => {
  const game = Game.newGame(content);
  Object.assign(game.state, { chapter: 7, turn: 2, dateLabel: 'Sugar Bay' });
  game.state.flags.faith_table = 'direct';
  game.completeScene('party-faith-count');
  const issue = socialIssues(game.state)[0]!;
  expect(issue.ids).toEqual(['live-kitchens']);
  expect(issue.posts.map(p => p.author)).toContain('meals');
  expect(issue.posts.some(p => p.author === 'bia')).toBe(false);
  const restored = Game.fromState(content, structuredClone(game.state));
  restored.state.flags.faith_table = 'municipal';
  restored.completeScene('party-faith-count');
  restored.endTurn();
  const closed = socialIssues(restored.state).find(i => i.slot === '7.2')!;
  expect(closed.ids.filter(id => id === 'live-kitchens')).toHaveLength(1);
  expect(closed.ids).not.toContain('live-second-sitting');
  expect(closed.posts.filter(p => p.author === 'meals')).toEqual(issue.posts.filter(p => p.author === 'meals'));
  expect(closed.posts.some(p => p.author === 'bia')).toBe(true);
});

it('schedules only stories with a real meeting and keeps event-only news off the closing wire', () => {
  const live = content.news.filter(item => item.afterScene);
  expect(live.length).toBeGreaterThan(0);
  for (const item of live) expect(content.scenes.some(sc => sc.id === item.afterScene), item.id).toBe(true);
  const game = Game.newGame(content);
  Object.assign(game.state, { chapter: 7, turn: 2 });
  game.state.flags.faith_table = 'direct';
  game.collectEdition();
  expect(game.state.printedNews).not.toContain('live-kitchens');
});

it('archives the original endorsement alongside the subsequent public withdrawal', () => {
  const game = Game.newGame(content);
  Object.assign(game.state, { chapter: 8, turn: 2, dateLabel: 'Campaign week' });
  game.state.flags.fff_endorsement_announced = true;
  game.completeScene('party-fff-endorsement');
  expect(game.state.lastIssue?.ids).toContain('n82-clarion-pastors-lara');
  expect(game.state.lastIssue?.ids).not.toContain('live-pulpits-withdraw');
  const stillAllied = Game.fromState(content, structuredClone(game.state));
  stillAllied.completeScene('term-final-address');
  expect(stillAllied.state.lastIssue?.ids).not.toContain('live-pulpits-withdraw');
  game.state.flags['cabinet_betrayed.fff'] = true;
  game.state.flags.fff_endorses = 'solano';
  game.completeScene('term-final-address');
  game.endTurn();
  const ids = socialIssues(game.state).find(issue => issue.slot === '8.2')!.ids;
  expect(ids).toEqual(expect.arrayContaining(['n82-clarion-pastors-lara', 'live-pulpits-withdraw']));
});
