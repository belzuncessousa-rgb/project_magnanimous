import { it, expect } from 'vitest';
import { socialIssues } from '../../src/game/social';
import { governments } from './election-governments';
import { runRoute } from './harness';

for (const prefix of ['G19', 'G1 ', 'G2 ', 'G3 ']) {
  it('publishes a full personal timeline for ' + prefix, () => {
    const { game } = runRoute(governments().find(g => g.name.startsWith(prefix))!.route);
    const issues = socialIssues(game.state);
    expect(issues).toHaveLength(24);
    const posts = issues.flatMap(i => i.posts);
    const recurring = ['bia', 'nara', 'lino', 'teo', 'lena', 'joana', 'malu', 'rui', 'davi', 'iara', 'lucas', 'avros', 'solano'];
    for (const author of recurring) expect(posts.filter(p => p.author === author).length, author).toBeGreaterThanOrEqual(4);
    expect(new Set(posts.map(p => p.body)).size).toBe(posts.length);
    for (const issue of issues) {
      // A resident can respond to two different public decisions in the same issue.
      expect(new Set(issue.posts.map(p => p.author)).size, issue.slot).toBeGreaterThanOrEqual(4);
    }
    console.log(prefix, posts.length, 'personal posts,', posts.filter(p => p.photo).length, 'pictures');
  });
}
