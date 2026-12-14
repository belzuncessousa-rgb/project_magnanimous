import { parseExpr, type Expr } from '../core/expr';
import type { Scene, Step } from '../scene/types';

// A short exchange at a particular passage, compiled to ordinary conditional prose.
// Within a topic use the first applicable account. Separate topics may coexist.
// This keeps cabinet substitutions, saves, read history and the skip key on the normal path.
export interface Briefing {
  scene: string;
  beat?: string;
  after?: number;
  cases: { when: string; lines: [string, string][] }[];
}

export function addBriefings(scenes: Scene[], raw: unknown, warnings: string[]) {
  if (!Array.isArray(raw)) return;
  for (const topic of raw as Briefing[]) {
    const scene = scenes.find(s => s.id === topic.scene);
    const beat = topic.beat ? scene?.beats.find(b => b.id === topic.beat) : scene?.beats[0];
    if (!beat) { warnings.push('Missing briefing passage ' + topic.scene); continue; }
    const added: Step[] = [];
    let prior: Expr | undefined;
    for (const entry of topic.cases) {
      const rule = parseExpr(entry.when);
      const cond: Expr = prior ? { t: 'bin', op: '&&', l: rule, r: { t: 'not', e: prior } } : rule;
      prior = prior ? { t: 'bin', op: '||', l: prior, r: rule } : rule;
      for (const [speaker, text] of entry.lines) {
        added.push({ type: 'prose', prose: { role: speaker ? 'speech' : 'narration',
          ...(speaker ? { speaker } : {}), text, effects: [], cond } });
      }
    }
    const first = beat.steps[0];
    const offset = first?.type === 'prose' && first.prose.role === 'narration' && !first.prose.cond ? 1 : 0;
    beat.steps.splice(topic.after ?? offset, 0, ...added);
  }
}
